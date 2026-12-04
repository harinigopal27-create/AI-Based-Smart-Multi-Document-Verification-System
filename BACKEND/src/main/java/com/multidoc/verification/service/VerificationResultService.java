
package com.multidoc.verification.service;

import com.multidoc.verification.dto.VerificationResponse;
import com.multidoc.verification.entity.Document;
import com.multidoc.verification.entity.VerificationResult;
import com.multidoc.verification.enums.DocumentStatus;
import com.multidoc.verification.repository.DocumentRepository;
import com.multidoc.verification.repository.VerificationResultRepository;

import jakarta.transaction.Transactional;

import org.springframework.stereotype.Service;

import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.HexFormat;

@Service
public class VerificationResultService {

    private final DocumentRepository documentRepository;
    private final VerificationResultRepository verificationResultRepository;

    public VerificationResultService(
            DocumentRepository documentRepository,
            VerificationResultRepository verificationResultRepository) {

        this.documentRepository = documentRepository;
        this.verificationResultRepository = verificationResultRepository;
    }

    @Transactional
    public VerificationResponse verifyDocument(
            String documentId,
            Long userId) throws IOException {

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

        Path filePath = Path.of(document.getStoragePath());

        boolean fileExists = Files.isRegularFile(filePath);
        boolean hashMatches = false;

        DocumentStatus status;
        String remarks;

        if (!fileExists) {

            status = DocumentStatus.FAILED;

            remarks = "The uploaded file could not be found in storage.";

        } else {

            String calculatedHash = calculateSha256(filePath);

            hashMatches = calculatedHash.equalsIgnoreCase(
                    document.getSha256Hash()
            );

            if (hashMatches) {

                status = DocumentStatus.NOT_VERIFIED;

                remarks = "File exists and its SHA-256 hash matches the upload record. Document authenticity has not yet been confirmed by the issuer.";

            } else {

                status = DocumentStatus.REVIEW_REQUIRED;

                remarks = "The current file hash does not match the upload record. Manual investigation is required.";
            }
        }

        document.setStatus(status);
        documentRepository.save(document);

        VerificationResult result = verificationResultRepository
                .findByDocument_Id(document.getId())
                .orElseGet(VerificationResult::new);

        result.setDocument(document);
        result.setVerificationStatus(status);
        result.setFileExists(fileExists);
        result.setHashMatches(hashMatches);
        result.setRemarks(remarks);

        VerificationResult savedResult =
                verificationResultRepository.save(result);

        return toResponse(savedResult);
    }

    @Transactional
    public VerificationResponse getVerificationResult(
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

        VerificationResult result = verificationResultRepository
                .findByDocument_Id(document.getId())
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Verification has not been performed for this document."
                        )
                );

        return toResponse(result);
    }

    private String calculateSha256(Path filePath)
            throws IOException {

        try {

            MessageDigest digest =
                    MessageDigest.getInstance("SHA-256");

            try (InputStream inputStream =
                         Files.newInputStream(filePath)) {

                byte[] buffer = new byte[8192];

                int bytesRead;

                while ((bytesRead = inputStream.read(buffer)) != -1) {
                    digest.update(buffer, 0, bytesRead);
                }
            }

            return HexFormat.of().formatHex(digest.digest());

        } catch (NoSuchAlgorithmException exception) {

            throw new IllegalStateException(
                    "SHA-256 algorithm is not available.",
                    exception
            );
        }
    }

    private VerificationResponse toResponse(
            VerificationResult result) {

        Document document = result.getDocument();

        return new VerificationResponse(
                document.getPublicDocumentId(),
                document.getOriginalFileName(),
                result.getVerificationStatus(),
                result.isFileExists(),
                result.isHashMatches(),
                result.getRemarks(),
                result.getCheckedAt()
        );
    }
}
