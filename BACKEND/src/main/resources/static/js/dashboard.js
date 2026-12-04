
const API_URL = "http://localhost:8080";

function getCurrentUserId() {
    return localStorage.getItem("userId");
}

function requireLogin() {
    if (!getCurrentUserId()) {
        window.location.replace("login.html");
        return false;
    }
    return true;
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

function getDashboardStatus(status) {
    const value = String(status || "").toUpperCase();

    if (["VERIFIED", "GENUINE", "AUTHENTIC"].includes(value)) {
        return "verified";
    }

    if (["CONFIRMED_FAKE", "INVALID", "REJECTED"].includes(value)) {
        return "failed";
    }

    if (["UPLOADED", "PENDING", "PROCESSING", "NOT_VERIFIED", "REVIEW_REQUIRED"].includes(value)) {
        return "pending";
    }

    return "other";
}

async function loadDashboard() {
    if (!requireLogin()) return;

    const userId = getCurrentUserId();

    const welcomeName = document.getElementById("welcomeName");
    const userEmail = document.getElementById("userEmail");

    if (welcomeName) {
        welcomeName.textContent = localStorage.getItem("fullName") || "User";
    }

    if (userEmail) {
        userEmail.textContent = localStorage.getItem("email") || "";
    }

    try {
        const response = await fetch(`${API_URL}/api/documents/user/${userId}`);

        if (!response.ok) {
            throw new Error(`Unable to load documents (${response.status})`);
        }

        const result = await response.json();
        const documents = Array.isArray(result) ? result : (result.documents || []);

        const verified = documents.filter(doc => getDashboardStatus(doc.status) === "verified").length;
        const pending = documents.filter(doc => getDashboardStatus(doc.status) === "pending").length;
        const other = documents.filter(doc =>
            ["failed", "other"].includes(getDashboardStatus(doc.status))
        ).length;

        const totalElement = document.getElementById("totalDocuments");
        const verifiedElement = document.getElementById("verifiedDocuments");
        const pendingElement = document.getElementById("pendingDocuments");
        const otherElement = document.getElementById("otherDocuments");

        if (totalElement) totalElement.textContent = documents.length;
        if (verifiedElement) verifiedElement.textContent = verified;
        if (pendingElement) pendingElement.textContent = pending;
        if (otherElement) otherElement.textContent = other;

        const tableBody = document.getElementById("recentDocumentsBody");

        if (tableBody) {
            const recentDocuments = [...documents].slice(-5).reverse();

            tableBody.innerHTML = recentDocuments.length
                ? recentDocuments.map(doc => `
                    <tr>
                        <td>${escapeHTML(doc.documentName || doc.originalFileName || "Document")}</td>
                        <td>${escapeHTML(doc.documentType || "OTHER")}</td>
                        <td>${escapeHTML(doc.status || "PENDING")}</td>
                        <td>${escapeHTML(doc.documentId || doc.publicDocumentId || "-")}</td>
                    </tr>
                `).join("")
                : `<tr><td colspan="4">No documents uploaded yet.</td></tr>`;
        }

    } catch (error) {
        console.error("Dashboard error:", error);
        const tableBody = document.getElementById("recentDocumentsBody");

        if (tableBody) {
            tableBody.innerHTML =
                `<tr><td colspan="4">Unable to load documents. Please refresh.</td></tr>`;
        }
    }
}

const logoutButton = document.getElementById("logoutButton");

if (logoutButton) {
    logoutButton.addEventListener("click", function () {
        localStorage.removeItem("userId");
        localStorage.removeItem("fullName");
        localStorage.removeItem("email");
        localStorage.removeItem("preferredLanguage");
        window.location.replace("login.html");
    });
}

loadDashboard();
