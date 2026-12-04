
const API_URL = "http://localhost:8080";

function checkUploadLogin() {
    const userId = localStorage.getItem("userId");

    if (!userId) {
        window.location.replace("login.html");
        return null;
    }

    return userId;
}

const uploadForm = document.getElementById("uploadForm");

if (uploadForm) {
    uploadForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const userId = checkUploadLogin();
        if (!userId) return;

        const fileInput = document.getElementById("documentFile");
        const typeInput = document.getElementById("documentType");
        const button = document.getElementById("uploadButton");
        const message = document.getElementById("uploadMessage");

        const file = fileInput.files[0];
        const documentType = typeInput.value;

        if (!file) {
            message.textContent = "Please select a document.";
            message.style.color = "#dc2626";
            return;
        }

        if (!documentType) {
            message.textContent = "Please select a document type.";
            message.style.color = "#dc2626";
            return;
        }

        const allowedTypes = [
            "application/pdf",
            "image/png",
            "image/jpeg",
            "image/bmp",
            "image/tiff"
        ];

        if (!allowedTypes.includes(file.type)) {
            message.textContent = "Please upload a PDF or supported image file.";
            message.style.color = "#dc2626";
            return;
        }

        if (file.size > 10 * 1024 * 1024) {
            message.textContent = "File size must not exceed 10 MB.";
            message.style.color = "#dc2626";
            return;
        }

        const formData = new FormData();
        formData.append("file", file);
        formData.append("documentName", file.name);
        formData.append("documentType", documentType);
        formData.append("userId", userId);

        button.disabled = true;
        button.textContent = "Uploading...";
        message.textContent = "";

        try {
            const response = await fetch(`${API_URL}/api/documents/upload`, {
                method: "POST",
                body: formData
            });

            const result = await response.json().catch(() => ({}));

            if (!response.ok) {
                throw new Error(result.message || result.error || "Document upload failed.");
            }

            message.style.color = "#15803d";
            message.textContent =
                `Upload successful! Document ID: ${result.documentId || "Created"}`;

            uploadForm.reset();

        } catch (error) {
            message.style.color = "#dc2626";
            message.textContent = error.message || "Unable to upload document.";
        } finally {
            button.disabled = false;
            button.textContent = "Upload Document";
        }
    });
}

if (!localStorage.getItem("userId")) {
    window.location.replace("login.html");
}
