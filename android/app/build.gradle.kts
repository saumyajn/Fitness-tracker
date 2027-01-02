plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}
android {
    namespace = "com.saumya.fitness"
    compileSdk = 36
    defaultConfig {
        applicationId = "com.saumya.fitness"
        minSdk = 28
        targetSdk = 36
        versionCode = 16
        versionName = "12.1"
    }
    // The app shows the same files as the website, packed inside it.
    sourceSets["main"].assets.srcDir("../../web")
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
}
// Built with whichever JDK Gradle runs on, such as the one bundled with Android Studio.
kotlin {
    compilerOptions { jvmTarget.set(org.jetbrains.kotlin.gradle.dsl.JvmTarget.JVM_17) }
}
dependencies {
    implementation("androidx.health.connect:connect-client:1.1.0")
    implementation("com.google.android.gms:play-services-code-scanner:16.1.0")
    implementation("com.google.android.gms:play-services-mlkit-text-recognition:19.0.1")
    implementation("androidx.activity:activity-ktx:1.10.1")
    implementation("androidx.lifecycle:lifecycle-runtime-ktx:2.8.7")
}
