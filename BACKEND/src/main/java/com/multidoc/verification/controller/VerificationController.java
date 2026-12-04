
package com.multidoc.verification.controller;

import com.multidoc.verification.dto.VerificationResponse;
import com.multidoc.verification.service.VerificationResultService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;

@RestController
@RequestMapping("/api/verification")
public class VerificationController {

    private final VerificationResultService verificationResultService;

    public VerificationController(
            VerificationResultService verificationResultService) {

        this.verificationResultService = verificationResultService;
    }

    @PostMapping("/{documentId}")
    public ResponseEntity<VerificationResponse> verifyDocument(
            @PathVariable String documentId,
            @RequestParam Long userId) throws IOException {

        VerificationResponse response =
                verificationResultService.verifyDocument(
                        documentId,
                        userId
                );

        return ResponseEntity.ok(response);
    }

    @GetMapping("/{documentId}")
    public ResponseEntity<VerificationResponse> getVerificationResult(
            @PathVariable String documentId,
            @RequestParam Long userId) {

        VerificationResponse response =
                verificationResultService.getVerificationResult(
                        documentId,
                        userId
                );

        return ResponseEntity.ok(response);
    }
}
