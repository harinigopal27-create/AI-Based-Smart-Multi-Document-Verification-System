
package com.multidoc.verification.dto;

import java.time.LocalDateTime;

public record OcrResponse(
        String documentId,
        String language,
        String extractedText,
        int pagesProcessed,
        LocalDateTime processedAt,
        String message
) {
}
