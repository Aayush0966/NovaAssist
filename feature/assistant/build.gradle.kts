plugins {
    alias(libs.plugins.novaassist.android.feature)
}

android {
    namespace = "com.novaassist.feature.assistant"
}

dependencies {
    implementation(project(":core:nlu"))
}
