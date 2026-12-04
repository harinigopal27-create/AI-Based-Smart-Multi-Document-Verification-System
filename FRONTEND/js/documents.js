
const API_URL = "http://localhost:8080";

function escapeDocumentHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

async function loadUserDocuments() {
    const userId = localStorage.getItem("userId");
    const tableBody = document.getElementById("documentsTableBody");

    if (!userId) {
        window.location.replace("login.html");
        return;
    }

    if (!tableBody) return;

    tableBody.innerHTML =
        `<tr><td colspan="5">Loading documents...</td></tr>`;

    try {
        const response = await fetch(`${API_URL}/api/documents/user/${userId}`);

        if (!response.ok) {
            throw new Error(`Unable to retrieve documents (${response.status})`);
        }

        const result = await response.json();
        const documents = Array.isArray(result) ? result : (result.documents || []);

        if (documents.length === 0) {
            tableBody.innerHTML =
                `<tr><td colspan="5">No documents uploaded yet.</td></tr>`;
            return;
        }

        tableBody.innerHTML = documents.map(doc => {
            const documentId = doc.documentId || doc.publicDocumentId || "";

            return `
                <tr>
                    <td>${escapeDocumentHTML(doc.documentName || doc.originalFileName || "Document")}</td>
                    <td>${escapeDocumentHTML(doc.documentType || "OTHER")}</td>
                    <td>${escapeDocumentHTML(doc.status || "PENDING")}</td>
                    <td>${escapeDocumentHTML(documentId)}</td>
                    <td>${escapeDocumentHTML(doc.uploadedAt || "-")}</td>
                </tr>
            `;
        }).join("");

    } catch (error) {
        console.error("Documents error:", error);
        tableBody.innerHTML =
            `<tr><td colspan="5">Unable to load documents. Please try again.</td></tr>`;
    }
}

const refreshButton = document.getElementById("refreshDocumentsButton");

if (refreshButton) {
    refreshButton.addEventListener("click", loadUserDocuments);
}

const documentsLogoutButton = document.getElementById("logoutButton");

if (documentsLogoutButton) {
    documentsLogoutButton.addEventListener("click", function () {
        localStorage.clear();
        window.location.replace("login.html");
    });
}

loadUserDocuments();
