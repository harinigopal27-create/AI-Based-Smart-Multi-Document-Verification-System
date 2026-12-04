
package com.multidoc.verification.service;

import com.multidoc.verification.enums.DocumentType;
import org.springframework.stereotype.Service;

@Service
public class DocumentClassifierService {

    public DocumentType classifyDocument(String extractedText) {

        if (extractedText == null || extractedText.isBlank()) {
            return DocumentType.OTHER;
        }

        String text = extractedText.toLowerCase()
                .replaceAll("\\s+", " ");

        // Identity documents
        if (containsAny(text, "aadhaar", "aadhar", "uidai")) {
            return DocumentType.AADHAAR;
        }

        if (containsAny(text, "permanent account number", "pan card")) {
            return DocumentType.PAN_CARD;
        }

        if (containsAny(text, "passport")) {
            return DocumentType.PASSPORT;
        }

        if (containsAny(text, "driving licence", "driving license")) {
            return DocumentType.DRIVING_LICENSE;
        }

        if (containsAny(text, "voter id", "elector photo identity")) {
            return DocumentType.VOTER_ID;
        }

        if (containsAny(text, "ration card")) {
            return DocumentType.RATION_CARD;
        }

        // Academic documents
        if (containsAny(
                text,
                "marksheet",
                "mark sheet",
                "statement of marks"
        )) {
            return DocumentType.MARKSHEET;
        }

        if (containsAny(
                text,
                "degree certificate",
                "degree awarded"
        )) {
            return DocumentType.DEGREE_CERTIFICATE;
        }

        // Government certificates
        if (containsAny(text, "birth certificate")) {
            return DocumentType.BIRTH_CERTIFICATE;
        }

        if (containsAny(text, "income certificate")) {
            return DocumentType.INCOME_CERTIFICATE;
        }

        if (containsAny(text, "community certificate")) {
            return DocumentType.COMMUNITY_CERTIFICATE;
        }

        if (containsAny(text, "nativity certificate")) {
            return DocumentType.NATIVITY_CERTIFICATE;
        }

        // Experience documents
        if (containsAny(
                text,
                "experience letter",
                "work experience"
        )) {
            return DocumentType.EXPERIENCE_LETTER;
        }

        // Student and professional certificates
        if (containsAny(
                text,
                "course completion",
                "completion certificate",
                "certificate of completion",
                "internship certificate",
                "workshop certificate",
                "training certificate",
                "hackathon certificate",
                "participation certificate",
                "achievement certificate",
                "professional certification",
                "certificate of participation",
                "certificate of achievement",
                "certified that",
                "successfully completed"
        )) {
            return DocumentType.CERTIFICATE;
        }

        return DocumentType.OTHER;
    }

    private boolean containsAny(
            String text,
            String... keywords
    ) {

        for (String keyword : keywords) {

            if (text.contains(keyword)) {
                return true;
            }
        }

        return false;
    }
}
