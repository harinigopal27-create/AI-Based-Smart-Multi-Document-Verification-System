
package com.multidoc.verification.controller;

import com.multidoc.verification.dto.OcrResponse;
import com.multidoc.verification.service.OcrService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;

@RestController
@RequestMapping("/api/ocr")
public class OcrController {

    private final OcrService ocrService;

    public OcrController(OcrService ocrService) {
        this.ocrService = ocrService;
    }

    @PostMapping("/{documentId}")
    public ResponseEntity<OcrResponse> extractText(

            @PathVariable String documentId,

            @RequestParam Long userId,

            @RequestParam(defaultValue = "eng+tam")
            String language

    ) throws IOException {

        OcrResponse response = ocrService.processDocument(
                documentId,
                userId,
                language
        );

        return ResponseEntity.ok(response);
    }
}
