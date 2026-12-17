allprojects {
    repositories {
        google()
        mavenCentral()
    }
}

val newBuildDir: Directory = rootProject.layout.buildDirectory.dir("../../build").get()
rootProject.layout.buildDirectory.value(newBuildDir)

subprojects {
    val newSubprojectBuildDir: Directory = newBuildDir.dir(project.name)
    project.layout.buildDirectory.value(newSubprojectBuildDir)
}
subprojects {
    project.evaluationDependsOn(":app")
}

tasks.register<Delete>("clean") {
    delete(rootProject.layout.buildDirectory)
}

// Without Google services, swap Play Services Cronet for the embedded build
// (equivalent to --dart-define=cronetHttpNoPlay=true).
// Keep the version in sync with cronet_http's android/build.gradle.
if (!file("app/google-services.json").exists()) {
    subprojects {
        configurations.all {
            resolutionStrategy.dependencySubstitution {
                substitute(module("com.google.android.gms:play-services-cronet"))
                    .using(module("org.chromium.net:cronet-embedded:143.7445.0"))
            }
        }
    }
}