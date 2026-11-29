plugins {
    alias(libs.plugins.novaassist.android.application)
    alias(libs.plugins.novaassist.android.compose)
}

android {
    namespace = "com.novaassist"

    defaultConfig {
        applicationId = "com.novaassist"
        versionCode = 1
        versionName = "0.1.0"
    }

    buildTypes {
        release {
            isMinifyEnabled = true
            proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"), "proguard-rules.pro")
        }
    }

    // The .tflite model is memory-mapped at runtime, which needs it stored uncompressed.
    androidResources {
        noCompress += "tflite"
    }
}

dependencies {
    implementation(project(":core:model"))
    implementation(project(":core:domain"))
    implementation(project(":core:nlu"))
    implementation(project(":core:ml"))
    implementation(project(":core:data"))
    implementation(project(":core:system"))
    implementation(project(":core:designsystem"))

    implementation(project(":feature:home"))
    implementation(project(":feature:tasks"))
    implementation(project(":feature:notes"))
    implementation(project(":feature:clock"))
    implementation(project(":feature:usage"))
    implementation(project(":feature:assistant"))

    implementation(libs.androidx.core.ktx)
    implementation(libs.androidx.activity.compose)
    implementation(libs.androidx.navigation.compose)
}
