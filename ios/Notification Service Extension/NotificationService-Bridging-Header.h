// Types of flutter_vodozemac's ios/README_NOTIFICATION_DECRYPT.md, as function
// pointers because the library is loaded via dlopen from the app bundle.
#include <stdint.h>

typedef struct {
    char* plaintext;
    char* error;
} IOSDecryptResult;

typedef IOSDecryptResult (*IOSDecryptEventFn)(const char* pickled_session, const uint8_t* pickle_key, const char* ciphertext);
typedef void (*IOSFreeResultFn)(IOSDecryptResult result);
