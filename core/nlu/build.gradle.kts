plugins {
    alias(libs.plugins.novaassist.jvm.library)
}

dependencies {
    api(project(":core:domain"))
    testImplementation(libs.kotlinx.serialization.json)
}
