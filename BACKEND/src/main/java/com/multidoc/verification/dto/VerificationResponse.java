
package com.multidoc.verification.dto;

import com.multidoc.verification.enums.DocumentStatus;
import java.time.LocalDateTime;

public record VerificationResponse(
        String documentId,
        String originalFileName,
        DocumentStatus status,
        boolean fileExists,
        boolean hashMatches,
        String remarks,
        LocalDateTime checkedAt
) {
}
