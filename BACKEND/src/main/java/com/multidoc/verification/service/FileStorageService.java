
package com.multidoc.verification.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.Locale;
import java.util.Set;
import java.util.UUID;

@Service
public class FileStorageService {

    private final Path storageDirectory;

    private final Set<String> allowedExtensions;

    public FileStorageService(
            @Value("${app.file.storage-dir:./document-storage}")
            String storageDirectory,
            @Value("${app.file.allowed-extensions:pdf,png,jpg,jpeg}")
            String extensions) {

        this.storageDirectory = Paths.get(storageDirectory)
                .toAbsolutePath()
                .normalize();

        this.allowedExtensions = Set.of(
                extensions.toLowerCase(Locale.ROOT)
                        .replace(" ", "")
                        .split(",")
        );
    }

    public StoredFile store(MultipartFile file) throws IOException {

        if (file == null || file.isEmpty()) {
            throw new IllegalArgumentException(
                    "Please select a document."
            );
        }

        if (file.getSize() > 10 * 1024 * 1024) {
            throw new IllegalArgumentException(
                    "File size cannot exceed 10 MB."
            );
        }

        String originalName = file.getOriginalFilename();

        if (originalName == null || originalName.isBlank()) {
            throw new IllegalArgumentException(
                    "Invalid file name."
            );
        }

        String cleanName = Paths.get(originalName)
                .getFileName()
                .toString();

        int dotIndex = cleanName.lastIndexOf('.');

        if (dotIndex <= 0 || dotIndex == cleanName.length() - 1) {
            throw new IllegalArgumentException(
                    "File extension is missing."
            );
        }

        String extension = cleanName.substring(dotIndex + 1)
                .toLowerCase(Locale.ROOT);

        if (!allowedExtensions.contains(extension)) {
            throw new IllegalArgumentException(
                    "Unsupported file format. Allowed formats: PDF, PNG and JPG."
            );
        }

        String storedName = UUID.randomUUID()
                + "." + extension;

        Files.createDirectories(storageDirectory);

        Path destination = storageDirectory
                .resolve(storedName)
                .normalize();

        if (!destination.startsWith(storageDirectory)) {
            throw new IllegalArgumentException(
                    "Invalid storage path."
            );
        }

        try (InputStream input = file.getInputStream()) {
            Files.copy(
                    input,
                    destination,
                    StandardCopyOption.REPLACE_EXISTING
            );
        } catch (IOException exception) {
            Files.deleteIfExists(destination);
            throw exception;
        }

        try {
            String hash = calculateSha256(destination);

            return new StoredFile(
                    cleanName,
                    storedName,
                    destination.toString(),
                    file.getContentType(),
                    file.getSize(),
                    hash
            );

        } catch (IOException exception) {
            Files.deleteIfExists(destination);
            throw exception;
        }
    }

    private String calculateSha256(Path file)
            throws IOException {

        try {
            MessageDigest digest =
                    MessageDigest.getInstance("SHA-256");

            try (InputStream input = Files.newInputStream(file)) {

                byte[] buffer = new byte[8192];

                int bytesRead;

                while ((bytesRead = input.read(buffer)) != -1) {
                    digest.update(buffer, 0, bytesRead);
                }
            }

            StringBuilder result = new StringBuilder();

            for (byte value : digest.digest()) {
                result.append(
                        String.format("%02x", value & 0xff)
                );
            }

            return result.toString();

        } catch (NoSuchAlgorithmException exception) {
            throw new IllegalStateException(
                    "SHA-256 is not available.",
                    exception
            );
        }
    }

    public record StoredFile(
            String originalFileName,
            String storedFileName,
            String storagePath,
            String contentType,
            Long fileSize,
            String sha256Hash
    ) {}
}
