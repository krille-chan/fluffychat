//
//  NotificationService.swift
//  Notification Extension
//
//  Created by Christian Pauly on 26.08.25.
//

import Foundation
import UserNotifications
import os

class NotificationService: UNNotificationServiceExtension {

    var contentHandler: ((UNNotificationContent) -> Void)?
    var bestAttemptContent: UNMutableNotificationContent?

    override func didReceive(
        _ request: UNNotificationRequest,
        withContentHandler contentHandler:
            @escaping (UNNotificationContent) -> Void
    ) {
        UNUserNotificationCenter.current().getDeliveredNotifications { delivered in
            self.handle(request, delivered: delivered, contentHandler: contentHandler)
        }
    }

    private func handle(
        _ request: UNNotificationRequest,
        delivered: [UNNotification],
        contentHandler: @escaping (UNNotificationContent) -> Void
    ) {
        self.contentHandler = contentHandler
        bestAttemptContent =
            (request.content.mutableCopy() as? UNMutableNotificationContent)

        guard let bestAttemptContent = bestAttemptContent else { return }

        // Uncomment to read the push message payload:
        // os_log("[FluffyChatPushHelper] New message received: %{public}@", log: .default, type: .error, bestAttemptContent.userInfo)
        os_log("[FluffyChatPushHelper] New message received")


        let counts = (bestAttemptContent.userInfo["counts"] as? String)
            .flatMap { try? JSONDecoder().decode(NotificationCounts.self, from: Data($0.utf8)) }
        let unread = counts?.unread
        let pushClientName = (bestAttemptContent.userInfo["devices"] as? String)
            .flatMap { try? JSONDecoder().decode([NotificationDevice].self, from: Data($0.utf8)) }?
            .first?.data.client_name

        // Check if notification contains room ID and event ID:
        guard let roomId = bestAttemptContent.userInfo["room_id"] as? String,
            let eventId = bestAttemptContent.userInfo["event_id"] as? String
        else {
            os_log("[FluffyChatPushHelper] Room ID or Event ID is missing!")
            var read: [UNNotification] = []
            if let counts = counts, (counts.unread ?? 0) == 0, let clientName = pushClientName {
                read = delivered.filter {
                    $0.request.content.threadIdentifier.hasPrefix("\(clientName)_")
                }
                UNUserNotificationCenter.current().removeDeliveredNotifications(
                    withIdentifiers: read.map { $0.request.identifier }
                )
            }
            let emptyContent = UNMutableNotificationContent()
            emptyContent.badge = NSNumber(value: delivered.count - read.count)
            contentHandler(emptyContent)
            return
        }

        let isReplacement = delivered.contains { $0.request.identifier == request.identifier }
        bestAttemptContent.badge = NSNumber(value: delivered.count + (isReplacement ? 0 : 1))

        // Set thread identifier and fallback body:
        bestAttemptContent.body = String(
            localized: "New message - open app to read",
            comment: "Default notification body"
        )

        // Set badge and fallback title:
        bestAttemptContent.title = String(
            localized: "\(unread ?? 1) unread messages",
            comment: "Default notification title"
        )

        // Fetch the client_name:
        guard let clientName = pushClientName else {
            bestAttemptContent.userInfo["error"] = "No client_name found in Push Notification!"
            contentHandler(bestAttemptContent)
            return
        }

        bestAttemptContent.threadIdentifier = "\(clientName)_\(roomId)"

        // Same keys flutter_local_notifications sets, so Dart can find and cancel this notification.
        // The identifier is the apns-collapse-id FluffyGate sets to the Dart notification id.
        bestAttemptContent.userInfo["NotificationId"] = Int(request.identifier)
        bestAttemptContent.userInfo["payload"] = "\(clientName)|\(roomId)|\(eventId)"
        // flutter_local_notifications forwards taps and actions only with these keys. All false
        // because in foreground the Dart push helper shows the notification itself.
        for key in ["presentAlert", "presentSound", "presentBadge"] {
            bestAttemptContent.userInfo[key] = false
        }
        // shortcut: call events get the message actions too, set it per event type if that bothers.
        bestAttemptContent.categoryIdentifier = "message"

        // Create database path:
        guard let containerPath = FileManager.default.containerURL(
                forSecurityApplicationGroupIdentifier: "group.im.fluffychat.app"
            ) else {
                os_log("[FluffyChatPushHelper] Unable to get container path!")
                contentHandler(bestAttemptContent)
                return
        }
        let databasePath = containerPath.appendingPathComponent("\(clientName).sqlite").path
        
        // Open database:
        let database: SqlCipherDatabase
        do {
            database = try getDatabase(path: databasePath)
        } catch {
            os_log("[FluffyChatPushHelper] Unable to open database: %{public}@", type: .error, String(describing: error))
            bestAttemptContent.userInfo["error"] = String(describing: error)
            contentHandler(bestAttemptContent)
            return
        }

        // Get room name:
        var roomName = getRoomNameFromDatabase(
            database: database,
            roomId: roomId
        )
        var roomAvatarUrl = getRoomAvatarFromDatabase(database: database, roomId: roomId)

        // Fall back to room heroes if no explicit room name
        if roomName == nil || roomAvatarUrl == nil {
            if let heroes = getRoomheroesFromDatabase(
                database: database,
                roomId: roomId
            ) {
                if !heroes.isEmpty {
                    roomName =
                        roomName
                        ?? heroes.map { hero in
                            hero.content.displayname
                                ?? String(localized: "FluffyChat User")
                        }.joined(separator: ", ")
                    roomAvatarUrl = roomAvatarUrl ?? heroes.first?.content.avatar_url
                } else {
                    roomName = roomName ?? String(localized: "emptyChat", defaultValue: "Empty chat")
                }
            } else {
                roomName = roomName ?? String(localized: "newChat", defaultValue: "New chat")
            }
        }

        if let roomName = roomName {
            bestAttemptContent.title = roomName
            bestAttemptContent.userInfo["room_name"] = roomName
        }
        
        if let roomAvatarUrl = roomAvatarUrl {
            bestAttemptContent.userInfo["room_avatar"] = roomAvatarUrl
            do {
                let attachment = try downloadAttachment(url: roomAvatarUrl, containerPath: containerPath)
                bestAttemptContent.attachments = [attachment]
            } catch {
                os_log("[FluffyChatPushHelper] Unable to download avatar!")
            }
        }

        Task {
            do {
                let client = try await getMatrixClient(clientName: clientName)
                var eventData = try await downloadEvent(client: client, roomId: roomId, eventId: eventId)
                do {
                    eventData = try decryptEvent(eventData: eventData, database: database, roomId: roomId, userId: client.userId)
                } catch {
                    // Keep the encrypted fallback, e.g. when the megolm session is not in the database yet.
                    os_log("[FluffyChatPushHelper] Unable to decrypt event: %{public}@", type: .error, String(describing: error))
                }
                let event = try JSONDecoder().decode(MatrixEventJson.self, from: eventData)

                // Pass the event to the Dart SDK so it does not download it again.
                if let json = try JSONSerialization.jsonObject(with: eventData) as? [String: Any],
                    let content = json["content"]
                {
                    bestAttemptContent.userInfo["content"] = String(
                        decoding: try JSONSerialization.data(withJSONObject: content),
                        as: UTF8.self
                    )
                    bestAttemptContent.userInfo["type"] = event.type
                    bestAttemptContent.userInfo["sender"] = event.sender
                }

                let senderName = getUserFromDatabase(database: database, userId: event.sender, roomId: roomId)?
                    .content.displayname ?? event.sender
                if let body = eventToString(event: event, senderName: senderName, roomName: roomName) {
                    bestAttemptContent.body = body
                }
            } catch {
                os_log("[FluffyChatPushHelper] Unable to download event: %{public}@", type: .error, String(describing: error))
            }
            contentHandler(bestAttemptContent)
        }
    }

    /// Mirrors `_localizedBodyNormalMessage` from the Dart SDK's event_localizations.dart.
    /// Returns nil if there is no body so the fallback body stays.
    func eventToString(event: MatrixEventJson, senderName: String, roomName: String?) -> String? {
        // In direct chats the room name is the sender's name, so no prefix needed:
        let body = event.content.body.map { senderName == roomName ? $0 : "\(senderName): \($0)" }
        switch event.type {
        case "m.room.encrypted":
            return String(localized: "encryptedMessage", defaultValue: "Encrypted message")
        case "m.sticker":
            return String(localized: "sentASticker", defaultValue: "😊 \(senderName) sent a sticker")
        case "m.reaction":
            let reaction = event.content.relates_to?.key ?? event.content.body ?? ""
            return String(localized: "reactedWith", defaultValue: "\(senderName) reacted with \(reaction)")
        case "m.rtc.notification", "org.matrix.msc4075.rtc.notification", "m.call.notify":
            return String(localized: "incomingCallFrom", defaultValue: "Incoming call from \(senderName)")
        case "m.room.tombstone":
            return String(localized: "roomHasBeenUpgraded", defaultValue: "Room has been upgraded")
        case "m.poll.start", "org.matrix.msc3381.poll.start":
            return String(localized: "startedAPoll", defaultValue: "\(senderName) started a poll")
        case "m.poll.response", "org.matrix.msc3381.poll.response":
            return String(localized: "votedInAPoll", defaultValue: "\(senderName) voted in a poll")
        case "m.poll.end", "org.matrix.msc3381.poll.end":
            return String(localized: "pollHasBeenEnded", defaultValue: "Poll has been ended")
        case "m.room.message":
            switch event.content.msgtype {
            case "m.image": return String(localized: "sentAPicture", defaultValue: "🖼️ \(senderName) sent a picture")
            case "m.file": return String(localized: "sentAFile", defaultValue: "📁 \(senderName) sent a file")
            case "m.audio" where event.content.voice != nil: return String(localized: "voiceMessage", defaultValue: "Voice message")
            case "m.audio": return String(localized: "sentAnAudio", defaultValue: "🎤 \(senderName) sent an audio")
            case "m.video": return String(localized: "sentAVideo", defaultValue: "🎥 \(senderName) sent a video")
            case "m.location": return String(localized: "sharedTheLocation", defaultValue: "\(senderName) shared their location")
            case "m.sticker": return String(localized: "sentASticker", defaultValue: "😊 \(senderName) sent a sticker")
            case "m.emote": return event.content.body.map { "* \($0)" }
            default: return body
            }
        default:
            return body
        }
    }

    /// Loads the pickled inbound group session the Dart SDK stored for this room.
    func loadMegolmSession(database: SqlCipherDatabase, roomId: String, sessionId: String) throws -> String {
        guard let json = try database.scalar(
            query: "SELECT v FROM box_inbound_group_session WHERE k=?",
            args: [sessionId]
        ) else {
            throw DecryptError.sessionNotFound
        }
        let session = try JSONDecoder().decode(StoredInboundGroupSessionJson.self, from: Data(json.utf8))
        guard session.room_id == roomId else { throw DecryptError.roomMismatch }
        return session.pickle
    }

    /// Returns the event JSON with decrypted type and content, or unchanged if it is not encrypted.
    func decryptEvent(eventData: Data, database: SqlCipherDatabase, roomId: String, userId: String) throws -> Data {
        let event = try JSONDecoder().decode(MatrixEventJson.self, from: eventData)
        guard event.type == "m.room.encrypted" else { return eventData }
        guard let ciphertext = event.content.ciphertext, let sessionId = event.content.session_id else {
            throw DecryptError.invalidEvent
        }
        let pickle = try loadMegolmSession(database: database, roomId: roomId, sessionId: sessionId)

        let libURL = Bundle.main.bundleURL.deletingLastPathComponent().deletingLastPathComponent()
            .appendingPathComponent("Frameworks/flutter_vodozemac.framework/flutter_vodozemac")
        guard let handle = dlopen(libURL.path, RTLD_NOW),
            let decryptSymbol = dlsym(handle, "ios_decrypt_event"),
            let freeSymbol = dlsym(handle, "ios_free_result")
        else {
            throw DecryptError.libraryNotLoaded(dlerror().map { String(cString: $0) } ?? "unknown dlopen error")
        }
        let decrypt = unsafeBitCast(decryptSymbol, to: IOSDecryptEventFn.self)
        let freeResult = unsafeBitCast(freeSymbol, to: IOSFreeResultFn.self)

        // Same as Dart SDK's String.toPickleKey(): UTF-16 code units as bytes, zero padded to 32.
        let pickleKey = (userId.utf16.map { UInt8(truncatingIfNeeded: $0) } + Array(repeating: 0, count: 32)).prefix(32)
        let result = decrypt(pickle, Array(pickleKey), ciphertext)
        defer { freeResult(result) }
        guard let plaintext = result.plaintext else {
            throw DecryptError.failed(result.error.map { String(cString: $0) } ?? "unknown error")
        }

        let plaintextData = Data(String(cString: plaintext).utf8)
        guard var json = try JSONSerialization.jsonObject(with: eventData) as? [String: Any],
            let decrypted = try JSONSerialization.jsonObject(with: plaintextData) as? [String: Any]
        else { throw DecryptError.invalidEvent }
        guard decrypted["room_id"] as? String == roomId else { throw DecryptError.roomMismatch }
        // Plaintext has no sender, event_id etc., so only replace type and content.
        json["type"] = decrypted["type"]
        var content = decrypted["content"] as? [String: Any] ?? [:]
        // Relations are sent unencrypted, like the Dart SDK does we take them from the outer content:
        if let relatesTo = (json["content"] as? [String: Any])?["m.relates_to"] {
            content["m.relates_to"] = relatesTo
        }
        json["content"] = content
        return try JSONSerialization.data(withJSONObject: json)
    }

    func downloadEvent(
        client: MatrixClient,
        roomId: String,
        eventId: String
    ) async throws -> Data {
        let url = client.homeserver
            .appendingPathComponent("_matrix/client/v3/rooms")
            .appendingPathComponent(roomId)
            .appendingPathComponent("event")
            .appendingPathComponent(eventId)
        return try await httpRequest(url, headers: ["Authorization": "Bearer \(client.accessToken)"])
    }

    override func serviceExtensionTimeWillExpire() {
        // Called just before the extension will be terminated by the system.
        // Use this as an opportunity to deliver your "best attempt" at modified content, otherwise the original push payload will be used.
        if let contentHandler = contentHandler,
            let bestAttemptContent = bestAttemptContent
        {
            contentHandler(bestAttemptContent)
        }
    }

    func getDatabase(path: String) throws -> SqlCipherDatabase {
        return try SqlCipherDatabase.open(path: path, key: readSecureStorage(key: "database_password"))
    }

    /// Same keychain item flutter_secure_storage uses with `groupId: group.im.fluffychat.app`.
    func secureStorageQuery(key: String) -> [String: Any] {
        return [
            kSecClass as String: kSecClassGenericPassword,
            kSecAttrService as String: "flutter_secure_storage_service",
            kSecAttrAccount as String: key,
            kSecAttrAccessGroup as String: "group.im.fluffychat.app",
        ]
    }

    func readSecureStorage(key: String) throws -> String {
        var query = secureStorageQuery(key: key)
        query[kSecReturnData as String] = true

        var item: CFTypeRef?
        let status = SecItemCopyMatching(query as CFDictionary, &item)

        guard status == errSecSuccess,
            let data = item as? Data,
            let value = String(data: data, encoding: .utf8)
        else {
            throw DatabaseKeyError.keychain(status)
        }
        return value
    }

    /// HTTP request which throws on non-2xx responses and returns the body.
    func httpRequest(
        _ url: URL,
        method: String = "GET",
        headers: [String: String] = [:],
        body: Data? = nil
    ) async throws -> Data {
        var request = URLRequest(url: url)
        request.httpMethod = method
        request.httpBody = body
        request.allHTTPHeaderFields = headers
        let (data, response) = try await URLSession.shared.data(for: request)
        let status = (response as? HTTPURLResponse)?.statusCode ?? -1
        guard (200..<300).contains(status) else {
            throw HttpRequestError.unexpectedStatus(status)
        }
        return data
    }

    /// Loads homeserver and access token which the Dart SDK stores in the secure
    /// storage (`client_data_<clientName>`). With Matrix native OIDC, the token
    /// gets refreshed if it expires in under 5s (the app itself refreshes 30s+
    /// before, so we do not race it) and written back for the app.
    @MainActor func getMatrixClient(clientName: String) async throws -> MatrixClient {
        // Chain calls of parallel notifications, so they don't refresh with the same refresh token:
        let task = Task { [previous = Self.lastMatrixClientTask] in
            _ = try? await previous?.value
            return try await self.loadMatrixClient(clientName: clientName)
        }
        Self.lastMatrixClientTask = task
        return try await task.value
    }

    @MainActor private static var lastMatrixClientTask: Task<MatrixClient, Error>?

    private func loadMatrixClient(clientName: String) async throws -> MatrixClient {
        let storageKey = "client_data_\(clientName)"
        var client = try JSONDecoder().decode(
            [String: String].self,
            from: Data(readSecureStorage(key: storageKey).utf8)
        )
        guard let accessToken = client["token"],
            let userId = client["user_id"],
            let homeserver = client["homeserver_url"].flatMap(URL.init(string:))
        else {
            throw DatabaseKeyError.invalidData
        }

        guard let oidcClientId = client["oidc_client_id"],
            let refreshToken = client["refresh_token"],
            let expiresAtMs = client["token_expires_at"].flatMap(Double.init),
            Date(timeIntervalSince1970: expiresAtMs / 1000).timeIntervalSinceNow <= 5
        else {
            return (homeserver, accessToken, userId)
        }

        os_log("[FluffyChatPushHelper] Refreshing access token...")

        let authMetadata = try JSONDecoder().decode(
            AuthMetadataJson.self,
            from: await httpRequest(homeserver.appendingPathComponent("_matrix/client/v1/auth_metadata"))
        )
        // shortcut: URLComponents does not escape "+" (means space in forms), fine for MAS tokens; encode manually if a server issues tokens with "+".
        var form = URLComponents()
        form.queryItems = [
            URLQueryItem(name: "grant_type", value: "refresh_token"),
            URLQueryItem(name: "refresh_token", value: refreshToken),
            URLQueryItem(name: "client_id", value: oidcClientId),
        ]
        let tokenResponse = try JSONDecoder().decode(
            OidcTokenResponseJson.self,
            from: await httpRequest(
                authMetadata.token_endpoint,
                method: "POST",
                headers: ["Content-Type": "application/x-www-form-urlencoded"],
                body: Data((form.percentEncodedQuery ?? "").utf8)
            )
        )

        // Same fields as MatrixSdkDatabase.storeClient(); nil removes the key like the SDK does.
        client["token"] = tokenResponse.access_token
        client["refresh_token"] = tokenResponse.refresh_token
        client["token_expires_at"] = tokenResponse.expires_in.map {
            String(Int64((Date().timeIntervalSince1970 + $0) * 1000))
        }
        let status = SecItemUpdate(
            secureStorageQuery(key: storageKey) as CFDictionary,
            [kSecValueData as String: try JSONEncoder().encode(client)] as CFDictionary
        )
        guard status == errSecSuccess else { throw DatabaseKeyError.keychain(status) }
        return (homeserver, tokenResponse.access_token, userId)
    }

    func getUserFromDatabase(
        database: SqlCipherDatabase,
        userId: String,
        roomId: String
    ) -> UserEventJson? {
        let roomMemberDatabaseKey = [roomId, userId].joined(separator: "|")
        guard let event = try? database.scalar(
            query: "SELECT v FROM box_room_members WHERE k=?",
            args: [roomMemberDatabaseKey]
        ) else {
            return nil
        }
        return try? JSONDecoder().decode(
            UserEventJson.self,
            from: Data(event.utf8),
        )
    }

    func getRoomAvatarFromDatabase(database: SqlCipherDatabase, roomId: String)
        -> String?
    {
        // Database key format: "roomId|eventType|stateKey"
        let roomAvatarDatabaseKey = [roomId, "m.room.avatar", ""].joined(
            separator: "|"
        )
        guard let event = try? database.scalar(
            query: "SELECT v FROM box_preload_room_states WHERE k=?",
            args: [roomAvatarDatabaseKey]
        ) else {
            return nil
        }
        
        let roomAvatarEvent = try? JSONDecoder().decode(
            RoomAvatarEventJson.self,
            from: event.data(using: .utf8)!
        )
        if let avatarUrl = roomAvatarEvent?.content.url, !avatarUrl.isEmpty {
            return avatarUrl
        }
        return nil
    }
    
    func getRoomNameFromDatabase(database: SqlCipherDatabase, roomId: String)
        -> String?
    {
        // Database key format: "roomId|eventType|stateKey"
        let roomNameDatabaseKey = [roomId, "m.room.name", ""].joined(
            separator: "|"
        )
        guard let event = try? database.scalar(
            query: "SELECT v FROM box_preload_room_states WHERE k=?",
            args: [roomNameDatabaseKey]
        ) else {
            return nil
        }
        
        let roomNameEvent = try? JSONDecoder().decode(
            RoomNameEventJson.self,
            from: event.data(using: .utf8)!
        )
        if let name = roomNameEvent?.content.name, !name.isEmpty {
            return name
        }
        return nil
    }

    func getRoomheroesFromDatabase(database: SqlCipherDatabase, roomId: String)
        -> [UserEventJson]?
    {
        guard let event = try? database.scalar(
            query: "SELECT v FROM box_rooms WHERE k=?",
            args: [roomId]
        ) else {
            return nil
        }
        
        let room = try? JSONDecoder().decode(
            RoomJson.self,
            from: event.data(using: .utf8)!
        )
        let heroes = room?.summary.heroes.map { hero in
            return getUserFromDatabase(
                database: database,
                userId: hero,
                roomId: roomId
            )
        }.compactMap { $0 }
        return heroes
    }
    
    func downloadAttachment(url: String, containerPath: URL) throws -> UNNotificationAttachment {
        let downloadDirectory = containerPath.appendingPathComponent("fluffychat_download_cache")
        
        let mxcComponents = url.replacingOccurrences(of: "mxc://", with: "").split(separator: "/")
        guard mxcComponents.count == 2 else {
            throw NSError(domain: "FamedlyPushHelper", code: 1, userInfo: [NSLocalizedDescriptionKey: "Invalid MXC URL format"])
        }
        
        let host = String(mxcComponents[0]).replacingOccurrences(of: ".", with: "_")
        let mediaId = String(mxcComponents[1])
        let fileName = "notification_\(host)_\(mediaId).png"
        let fileUrl = downloadDirectory.appendingPathComponent(fileName)

        // UNNotificationAttachment moves the file, so attach a copy to keep the cache:
        let tmpUrl = FileManager.default.temporaryDirectory
            .appendingPathComponent("\(UUID().uuidString).png")
        try FileManager.default.copyItem(at: fileUrl, to: tmpUrl)

        return try UNNotificationAttachment(identifier: "image", url: tmpUrl, options: nil)
    }
}

struct UserEventJson: Decodable {
    struct UserEventContentJson: Decodable {
        let displayname: String?
        let avatar_url: String?
    }
    let content: UserEventContentJson
}

struct RoomNameEventJson: Decodable {
    struct RoomNameEventContentJson: Decodable {
        let name: String?
    }
    let content: RoomNameEventContentJson
}

struct RoomAvatarEventJson: Decodable {
    struct RoomAvatarEventContentJson: Decodable {
        let url: String?
    }
    let content: RoomAvatarEventContentJson
}

struct RoomJson: Decodable {
    struct RoomSummaryJson: Decodable {
        let heroes: [String]
        enum CodingKeys: String, CodingKey {
            case heroes = "m.heroes"
        }
    }
    let summary: RoomSummaryJson
}

struct NotificationDevice: Decodable {
    struct NotificationDeviceData: Decodable {
        let client_name: String?
    }
    let data: NotificationDeviceData
}
struct NotificationCounts: Decodable {
    let unread: Int?
}

typealias MatrixClient = (homeserver: URL, accessToken: String, userId: String)

struct MatrixEventJson: Decodable {
    struct MatrixEventContentJson: Decodable {
        struct VoiceJson: Decodable {}
        struct RelatesToJson: Decodable {
            let key: String?
        }
        let body: String?
        let msgtype: String?
        let voice: VoiceJson?
        let ciphertext: String?
        let session_id: String?
        let relates_to: RelatesToJson?
        enum CodingKeys: String, CodingKey {
            case body, msgtype, ciphertext, session_id
            case voice = "org.matrix.msc3245.voice"
            case relates_to = "m.relates_to"
        }
    }
    let type: String
    let sender: String
    let content: MatrixEventContentJson
}

struct StoredInboundGroupSessionJson: Decodable {
    let room_id: String
    let pickle: String
}

struct AuthMetadataJson: Decodable {
    let token_endpoint: URL
}

struct OidcTokenResponseJson: Decodable {
    let access_token: String
    let refresh_token: String?
    let expires_in: Double?
}

enum DatabaseKeyError: Error { case keychain(OSStatus), invalidData }
enum HttpRequestError: Error { case unexpectedStatus(Int) }
enum DecryptError: Error { case invalidEvent, sessionNotFound, roomMismatch, libraryNotLoaded(String), failed(String) }
