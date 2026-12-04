
package com.multidoc.verification.repository;

import com.multidoc.verification.entity.Document;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface DocumentRepository
        extends JpaRepository<Document, Long> {

    Optional<Document> findByPublicDocumentId(
            String publicDocumentId
    );

    List<Document> findByUser_IdOrderByUploadedAtDesc(
            Long userId
    );

    Optional<Document> findByPublicDocumentIdAndUser_Id(
            String publicDocumentId,
            Long userId
    );

    boolean existsByPublicDocumentId(
            String publicDocumentId
    );
}
