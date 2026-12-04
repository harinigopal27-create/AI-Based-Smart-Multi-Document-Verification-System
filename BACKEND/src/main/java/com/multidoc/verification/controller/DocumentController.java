
package com.multidoc.verification.controller;

import com.multidoc.verification.dto.DocumentUploadResponse;
import com.multidoc.verification.enums.DocumentType;
import com.multidoc.verification.service.DocumentService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/documents")
public class DocumentController {

    private final DocumentService documentService;

    public DocumentController(DocumentService documentService) {
        this.documentService = documentService;
    }

    // 1. Upload document
    @PostMapping(
            value = "/upload",
            consumes = "multipart/form-data"
    )
    public ResponseEntity<DocumentUploadResponse> uploadDocument(

            @RequestParam("file") MultipartFile file,

            @RequestParam("documentType")
            DocumentType documentType,

            @RequestParam("userId")
            Long userId

    ) throws IOException {

        DocumentUploadResponse response =
                documentService.uploadDocument(
                        file,
                        documentType,
                        userId
                );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    // 2. Get user's document history
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<DocumentUploadResponse>>
            getUserDocuments(@PathVariable Long userId) {

        return ResponseEntity.ok(
                documentService.getUserDocuments(userId)
        );
    }

    // 3. Get individual document details
    @GetMapping("/{documentId}")
    public ResponseEntity<DocumentUploadResponse>
            getDocumentDetails(

                    @PathVariable String documentId,

                    @RequestParam Long userId) {

        return ResponseEntity.ok(
                documentService.getDocumentDetails(
                        documentId,
                        userId
                )
        );
    }
}
