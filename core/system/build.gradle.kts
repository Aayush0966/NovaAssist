plugins {
    alias(libs.plugins.novaassist.android.library)
}

android {
    namespace = "com.novaassist.core.system"
}

dependencies {
    implementation(project(":core:domain"))
    implementation(libs.androidx.core.ktx)
    implementation(libs.kotlinx.coroutines.android)
}
