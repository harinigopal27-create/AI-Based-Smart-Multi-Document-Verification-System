
package com.multidoc.verification.service;

import com.multidoc.verification.dto.DocumentUploadResponse;
import com.multidoc.verification.entity.Document;
import com.multidoc.verification.entity.User;
import com.multidoc.verification.enums.DocumentStatus;
import com.multidoc.verification.enums.DocumentType;
import com.multidoc.verification.repository.DocumentRepository;
import com.multidoc.verification.repository.UserRepository;

import jakarta.transaction.Transactional;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;
import java.util.UUID;

@Service
public class DocumentService {

    private final DocumentRepository documentRepository;
    private final UserRepository userRepository;
    private final FileStorageService fileStorageService;

    public DocumentService(
            DocumentRepository documentRepository,
            UserRepository userRepository,
            FileStorageService fileStorageService) {

        this.documentRepository = documentRepository;
        this.userRepository = userRepository;
        this.fileStorageService = fileStorageService;
    }

    // Upload a new document
    @Transactional
    public DocumentUploadResponse uploadDocument(
            MultipartFile file,
            DocumentType documentType,
            Long userId) throws IOException {

        if (documentType == null) {
            throw new IllegalArgumentException(
                    "Please select a document type."
            );
        }

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "User account not found."
                        )
                );

        FileStorageService.StoredFile storedFile =
                fileStorageService.store(file);

        try {
            Document document = new Document();

            document.setPublicDocumentId(generateDocumentId());

            document.setOriginalFileName(
                    storedFile.originalFileName()
            );

            document.setStoredFileName(
                    storedFile.storedFileName()
            );

            document.setStoragePath(
                    storedFile.storagePath()
            );

            document.setContentType(
                    storedFile.contentType()
            );

            document.setFileSize(
                    storedFile.fileSize()
            );

            document.setSha256Hash(
                    storedFile.sha256Hash()
            );

            document.setDocumentType(documentType);

            document.setStatus(DocumentStatus.UPLOADED);

            document.setUser(user);

            Document savedDocument =
                    documentRepository.save(document);

            return toResponse(savedDocument);

        } catch (RuntimeException exception) {

            Files.deleteIfExists(
                    Path.of(storedFile.storagePath())
            );

            throw exception;
        }
    }

    // Get all documents belonging to a user
    @Transactional
    public List<DocumentUploadResponse> getUserDocuments(
            Long userId) {

        if (!userRepository.existsById(userId)) {
            throw new IllegalArgumentException(
                    "User account not found."
            );
        }

        return documentRepository
                .findByUser_IdOrderByUploadedAtDesc(userId)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    // Get a particular document belonging to a user
    @Transactional
    public DocumentUploadResponse getDocumentDetails(
            String documentId,
            Long userId) {

        Document document = documentRepository
                .findByPublicDocumentIdAndUser_Id(
                        documentId,
                        userId
                )
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Document not found for this user."
                        )
                );

        return toResponse(document);
    }

    // Convert entity into response DTO
    private DocumentUploadResponse toResponse(
            Document document) {

        return new DocumentUploadResponse(
                document.getPublicDocumentId(),
                document.getOriginalFileName(),
                document.getDocumentType(),
                document.getStatus(),
                document.getSha256Hash(),
                document.getFileSize(),
                document.getUploadedAt(),
                "Document information retrieved successfully."
        );
    }

    // Generate a unique public document ID
    private String generateDocumentId() {

        String documentId;

        do {
            documentId = "DOC-" +
                    UUID.randomUUID()
                            .toString()
                            .replace("-", "")
                            .substring(0, 12)
                            .toUpperCase();

        } while (
                documentRepository.existsByPublicDocumentId(
                        documentId
                )
        );

        return documentId;
    }
    
}
