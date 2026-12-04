
package com.multidoc.verification.dto;

import com.multidoc.verification.enums.DocumentStatus;
import com.multidoc.verification.enums.DocumentType;

import lombok.AllArgsConstructor;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
@AllArgsConstructor
public class DocumentUploadResponse {

    private String documentId;

    private String originalFileName;

    private DocumentType documentType;

    private DocumentStatus status;

    private String sha256Hash;

    private Long fileSize;

    private LocalDateTime uploadedAt;

    private String message;
}
