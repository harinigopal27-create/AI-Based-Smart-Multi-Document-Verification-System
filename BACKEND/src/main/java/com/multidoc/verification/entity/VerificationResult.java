
package com.multidoc.verification.entity;

import com.multidoc.verification.enums.DocumentStatus;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Table(
    name = "verification_results",
    uniqueConstraints = {
        @UniqueConstraint(
            name = "uk_verification_document",
            columnNames = "document_id"
        )
    }
)
@Getter
@Setter
public class VerificationResult {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(
        name = "document_id",
        nullable = false,
        unique = true
    )
    private Document document;

    @Enumerated(EnumType.STRING)
    @Column(
        name = "verification_status",
        nullable = false,
        length = 30
    )
    private DocumentStatus verificationStatus;

    @Column(name = "file_exists", nullable = false)
    private boolean fileExists;

    @Column(name = "hash_matches", nullable = false)
    private boolean hashMatches;

    @Column(name = "remarks", columnDefinition = "TEXT")
    private String remarks;

    @Column(name = "checked_at", nullable = false)
    private LocalDateTime checkedAt;

    @PrePersist
    protected void onCreate() {
        checkedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        checkedAt = LocalDateTime.now();
    }
}
