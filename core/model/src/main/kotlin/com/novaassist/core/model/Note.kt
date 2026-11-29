package com.novaassist.core.model

import java.time.Instant

data class Note(
    val id: Long = 0,
    val body: String,
    val tags: List<String> = emptyList(),
    val createdAt: Instant,
    val updatedAt: Instant = createdAt,
) {
    companion object {
        private val HASHTAG = Regex("""#([\p{L}\p{N}_-]+)""")

        /** Splits "buy milk #groceries" into the body text and its hashtags. */
        fun parseTags(raw: String): Pair<String, List<String>> {
            val tags = HASHTAG.findAll(raw).map { it.groupValues[1].lowercase() }.distinct().toList()
            val body = raw.replace(HASHTAG, "").replace(Regex("""\s{2,}"""), " ").trim()
            return body to tags
        }
    }
}
