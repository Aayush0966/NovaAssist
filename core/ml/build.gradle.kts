plugins {
    alias(libs.plugins.novaassist.android.library)
}

android {
    namespace = "com.novaassist.core.ml"
}

dependencies {
    implementation(project(":core:nlu"))
    implementation(libs.litert)
}
