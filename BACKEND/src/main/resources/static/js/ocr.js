
const API_URL = "http://localhost:8080";

const ocrForm = document.getElementById("ocrForm");

if (ocrForm) {
    ocrForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const userId = localStorage.getItem("userId");

        if (!userId) {
            window.location.replace("login.html");
            return;
        }

        const documentId = document.getElementById("ocrDocumentId").value.trim();
        const language = document.getElementById("ocrLanguage").value;
        const button = document.getElementById("extractButton");
        const resultArea = document.getElementById("ocrResultArea");
        const extractedText = document.getElementById("extractedText");

        if (!documentId) {
            extractedText.textContent = "Please enter your Document ID.";
            resultArea.hidden = false;
            return;
        }

        button.disabled = true;
        button.textContent = "Extracting text...";
        resultArea.hidden = false;
        extractedText.textContent = "Please wait. Processing your document...";

        try {
            const params = new URLSearchParams({
                userId: userId,
                language: language
            });

            const response = await fetch(
                `${API_URL}/api/ocr/${encodeURIComponent(documentId)}?${params}`,
                { method: "POST" }
            );

            const result = await response.json().catch(() => ({}));

            if (!response.ok) {
                throw new Error(result.message || result.error || "OCR extraction failed.");
            }

            const text =
                result.extractedText ??
                result.text ??
                result.ocrText ??
                "No extracted text was returned.";

            extractedText.textContent = text;

        } catch (error) {
            extractedText.textContent =
                error.message || "Unable to extract text. Please try again.";
        } finally {
            button.disabled = false;
            button.textContent = "Extract Text";
        }
    });
}

// PRINT OCR REPORT
const printButton = document.getElementById("printReportButton");

if (printButton) {
    printButton.addEventListener("click", function () {
        const extractedText = document.getElementById("extractedText");

        if (!extractedText || !extractedText.textContent.trim()) {
            alert("Please extract document text before printing.");
            return;
        }

        const printWindow = window.open("", "_blank");

        if (!printWindow) {
            alert("Please allow pop-ups to print the report.");
            return;
        }

        const safeText = extractedText.textContent
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;");

        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>OCR Report - DocVerify AI</title>
                <meta charset="UTF-8">
                <style>
                    body {
                        font-family: Arial, sans-serif;
                        padding: 30px;
                        color: #17233d;
                    }
                    h1 {
                        color: #2457d6;
                    }
                    pre {
                        white-space: pre-wrap;
                        overflow-wrap: break-word;
                        font-family: Arial, sans-serif;
                        line-height: 1.6;
                    }
                </style>
            </head>
            <body>
                <h1>DocVerify AI - OCR Report</h1>
                <p>Extracted document text</p>
                <hr>
                <pre>${safeText}</pre>
            </body>
            </html>
        `);

        printWindow.document.close();
        printWindow.focus();
        printWindow.print();
    });
}

if (!localStorage.getItem("userId")) {
    window.location.replace("login.html");
}
