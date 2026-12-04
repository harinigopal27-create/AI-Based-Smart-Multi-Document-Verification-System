
package com.multidoc.verification.service;

import com.multidoc.verification.dto.OcrResponse;
import com.multidoc.verification.entity.Document;
import com.multidoc.verification.enums.DocumentType;
import com.multidoc.verification.repository.DocumentRepository;

import org.apache.pdfbox.Loader;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.rendering.PDFRenderer;
import org.apache.pdfbox.rendering.ImageType;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import javax.imageio.ImageIO;

import java.awt.image.BufferedImage;
import java.io.IOException;

import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Locale;
import java.util.concurrent.TimeUnit;

@Service
public class OcrService {

    private final DocumentRepository documentRepository;

    private final DocumentClassifierService documentClassifierService;

    private final String tesseractExecutable;
    private final String tessdataDirectory;

    private final int maxPdfPages;
    private final int pdfDpi;

    public OcrService(
            DocumentRepository documentRepository,
            DocumentClassifierService documentClassifierService,

            @Value("${app.ocr.tesseract-executable}")
            String tesseractExecutable,

            @Value("${app.ocr.tessdata-directory}")
            String tessdataDirectory,

            @Value("${app.ocr.max-pdf-pages:10}")
            int maxPdfPages,

            @Value("${app.ocr.pdf-dpi:200}")
            int pdfDpi) {

        this.documentRepository = documentRepository;
        this.documentClassifierService = documentClassifierService;
        this.tesseractExecutable = tesseractExecutable;
        this.tessdataDirectory = tessdataDirectory;
        this.maxPdfPages = maxPdfPages;
        this.pdfDpi = pdfDpi;
    }

    @Transactional
    public OcrResponse processDocument(
            String documentId,
            Long userId,
            String requestedLanguage) throws IOException {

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

        if (!Files.isRegularFile(filePath)) {
            throw new IllegalArgumentException(
                    "Uploaded document file was not found."
            );
        }

        validateConfiguration();

        String language = normalizeLanguage(requestedLanguage);

        String extension = getExtension(
                document.getOriginalFileName()
        );

        String extractedText;
        int pagesProcessed;

        if ("pdf".equals(extension)) {

            PdfOcrResult result = processPdf(
                    filePath,
                    language
            );

            extractedText = result.text();
            pagesProcessed = result.pages();

        } else if (List.of("png", "jpg", "jpeg")
                .contains(extension)) {

            BufferedImage image = ImageIO.read(filePath.toFile());

            if (image == null) {
                throw new IllegalArgumentException(
                        "The uploaded image cannot be read."
                );
            }

            image.flush();

            extractedText = runTesseract(
                    filePath,
                    language
            );

            pagesProcessed = 1;

        } else {

            throw new IllegalArgumentException(
                    "Unsupported OCR document format."
            );
        }

        if (extractedText == null || extractedText.isBlank()) {
            throw new IllegalArgumentException(
                    "No readable text was found in the document."
            );
        }

        // Automatically classify documents selected as OTHER.
        // Existing user-selected document types are preserved.
        if (document.getDocumentType() == DocumentType.OTHER) {

            DocumentType detectedType =
                    documentClassifierService.classifyDocument(
                            extractedText
                    );

            if (detectedType != DocumentType.OTHER) {
                document.setDocumentType(detectedType);
            }
        }

        LocalDateTime processedAt = LocalDateTime.now();

        document.setExtractedText(extractedText);
        document.setOcrLanguage(language);
        document.setOcrProcessedAt(processedAt);

        documentRepository.save(document);

        return new OcrResponse(
                document.getPublicDocumentId(),
                language,
                extractedText,
                pagesProcessed,
                processedAt,
                "Document text extracted successfully."
        );
    }

    private PdfOcrResult processPdf(
            Path pdfPath,
            String language) throws IOException {

        StringBuilder extractedText = new StringBuilder();

        int processedPages;

        try (PDDocument pdf = Loader.loadPDF(pdfPath.toFile())) {

            PDFRenderer renderer = new PDFRenderer(pdf);

            int totalPages = pdf.getNumberOfPages();

            processedPages = Math.min(
                    totalPages,
                    maxPdfPages
            );

            for (int page = 0; page < processedPages; page++) {

                BufferedImage image = renderer.renderImageWithDPI(
                        page,
                        pdfDpi,
                        ImageType.RGB
                );

                Path temporaryImage = Files.createTempFile(
                        "document-ocr-",
                        ".png"
                );

                try {

                    ImageIO.write(
                            image,
                            "png",
                            temporaryImage.toFile()
                    );

                    String pageText = runTesseract(
                            temporaryImage,
                            language
                    );

                    extractedText
                            .append("\n--- Page ")
                            .append(page + 1)
                            .append(" ---\n")
                            .append(pageText)
                            .append("\n");

                } finally {

                    Files.deleteIfExists(temporaryImage);
                    image.flush();
                }
            }
        }

        if (processedPages == 0) {
            throw new IllegalArgumentException(
                    "The PDF contains no pages."
            );
        }

        return new PdfOcrResult(
                extractedText.toString().trim(),
                processedPages
        );
    }

    private String runTesseract(
            Path imagePath,
            String language) throws IOException {

        Path outputFile = Files.createTempFile(
                "tesseract-output-",
                ".txt"
        );

        try {

            List<String> command = List.of(
                    tesseractExecutable,
                    imagePath.toString(),
                    "stdout",
                    "-l",
                    language,
                    "--tessdata-dir",
                    tessdataDirectory,
                    "--psm",
                    "3"
            );

            Process process = new ProcessBuilder(command)
                    .redirectErrorStream(true)
                    .redirectOutput(outputFile.toFile())
                    .start();

            boolean completed;

            try {

                completed = process.waitFor(
                        120,
                        TimeUnit.SECONDS
                );

            } catch (InterruptedException exception) {

                process.destroyForcibly();
                Thread.currentThread().interrupt();

                throw new IOException(
                        "OCR processing was interrupted.",
                        exception
                );
            }

            if (!completed) {

                process.destroyForcibly();

                throw new IOException(
                        "OCR processing timed out."
                );
            }

            String output = Files.readString(
                    outputFile,
                    StandardCharsets.UTF_8
            );

            if (process.exitValue() != 0) {

                throw new IOException(
                        "Tesseract OCR failed: " + output
                );
            }

            return output.trim();

        } finally {

            Files.deleteIfExists(outputFile);
        }
    }

    private void validateConfiguration() {

        if (!Files.isRegularFile(Path.of(tesseractExecutable))) {
            throw new IllegalStateException(
                    "Tesseract executable was not found."
            );
        }

        if (!Files.isDirectory(Path.of(tessdataDirectory))) {
            throw new IllegalStateException(
                    "Tesseract language directory was not found."
            );
        }

        if (maxPdfPages < 1 || pdfDpi < 100) {
            throw new IllegalStateException(
                    "Invalid OCR configuration."
            );
        }
    }

    private String normalizeLanguage(String language) {

        if (language == null || language.isBlank()) {
            language = "eng+tam";
        }

        String normalized = language
                .trim()
                .toLowerCase(Locale.ROOT);

        if (!List.of("eng", "tam", "eng+tam")
                .contains(normalized)) {

            throw new IllegalArgumentException(
                    "Language must be eng, tam or eng+tam."
            );
        }

        for (String code : normalized.split("\\+")) {

            if (!Files.isRegularFile(
                    Path.of(
                            tessdataDirectory,
                            code + ".traineddata"
                    ))) {

                throw new IllegalStateException(
                        "Missing OCR language data: " + code
                );
            }
        }

        return normalized;
    }

    private String getExtension(String fileName) {

        int dotIndex = fileName.lastIndexOf('.');

        if (dotIndex < 0) {
            return "";
        }

        return fileName.substring(dotIndex + 1)
                .toLowerCase(Locale.ROOT);
    }

    private record PdfOcrResult(
            String text,
            int pages
    ) {
    }
}
