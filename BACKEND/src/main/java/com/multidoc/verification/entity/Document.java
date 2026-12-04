
package com.multidoc.verification.entity;

import com.multidoc.verification.enums.DocumentStatus;
import com.multidoc.verification.enums.DocumentType;

import jakarta.persistence.*;

import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Table(
    name = "documents",
    indexes = {
        @Index(
            name = "idx_document_public_id",
            columnList = "public_document_id",
            unique = true
        ),
        @Index(
            name = "idx_document_user",
            columnList = "user_id"
        ),
        @Index(
            name = "idx_document_hash",
            columnList = "sha256_hash"
        )
    }
)
@Getter
@Setter
public class Document {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(
        name = "public_document_id",
        nullable = false,
        unique = true,
        length = 20
    )
    private String publicDocumentId;

    @Column(
        name = "original_file_name",
        nullable = false,
        length = 255
    )
    private String originalFileName;

    @Column(
        name = "stored_file_name",
        nullable = false,
        length = 255
    )
    private String storedFileName;

    @Column(
        name = "storage_path",
        nullable = false,
        length = 1000
    )
    private String storagePath;

    @Column(name = "content_type", length = 100)
    private String contentType;

    @Column(name = "file_size", nullable = false)
    private Long fileSize;

    @Column(
        name = "sha256_hash",
        nullable = false,
        length = 64
    )
    private String sha256Hash;

    @Enumerated(EnumType.STRING)
    @Column(
        name = "document_type",
        nullable = false,
        length = 40
    )
    private DocumentType documentType;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private DocumentStatus status = DocumentStatus.UPLOADED;

    @Column(
        name = "uploaded_at",
        nullable = false,
        updatable = false
    )
    private LocalDateTime uploadedAt;

    // OCR extracted information
    @Column(
        name = "extracted_text",
        columnDefinition = "TEXT"
    )
    private String extractedText;

    @Column(name = "ocr_language", length = 20)
    private String ocrLanguage;

    @Column(name = "ocr_processed_at")
    private LocalDateTime ocrProcessedAt;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @PrePersist
    protected void onCreate() {

        uploadedAt = LocalDateTime.now();

        if (status == null) {
            status = DocumentStatus.UPLOADED;
        }
    }
}
