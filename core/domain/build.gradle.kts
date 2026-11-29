plugins {
    alias(libs.plugins.novaassist.jvm.library)
}

dependencies {
    api(project(":core:model"))
    api(libs.kotlinx.coroutines.core)
}
