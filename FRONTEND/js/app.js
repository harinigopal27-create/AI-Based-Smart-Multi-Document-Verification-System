
const API_URL = "http://localhost:8080";

const translations = {
    en: {
        loginTitle: "Welcome Back",
        loginSubtitle: "Login to your account",
        registerTitle: "Create Account",
        registerSubtitle: "Register to get started",
        loginButton: "Login",
        registerButton: "Create Account",
        noAccountText: "Don't have an account?",
        haveAccountText: "Already have an account?",
        navDashboard: "Dashboard",
        navUpload: "Upload Document",
        navDocuments: "My Documents",
        navOCR: "Text Extraction",
        logoutText: "Logout",
        dashboard: "Dashboard",
        upload: "Upload Document",
        documents: "My Documents",
        ocr: "Text Extraction",
        welcome: "Welcome to DocVerify AI",
        dashboardDescription: "Manage and review your uploaded documents.",
        totalLabel: "Total Documents",
        verifiedLabel: "Verified",
        pendingLabel: "Pending / Review",
        failedLabel: "Other Statuses",
        recentTitle: "Recent Documents",
        recentSubtitle: "Your latest uploaded documents",
        viewAllButton: "View All",
        uploadHeading: "Upload Your Document",
        uploadDescription: "Select a document type and upload your file.",
        documentTypeLabel: "Document Type",
        fileLabel: "Choose Document",
        fileHint: "Choose a PDF or image file",
        uploadButton: "Upload Document",
        documentsHeading: "My Documents",
        documentsDescription: "View your uploaded documents.",
        addDocumentButton: "+ Add Document",
        ocrHeading: "Document Text Extraction",
        ocrDescription: "Extract text from an uploaded document using OCR.",
        ocrDocumentLabel: "Document ID",
        ocrLanguageLabel: "OCR Language",
        extractButton: "Extract Text",
        extractedTitle: "Extracted Text",
        printReportButton: "Print Report",
        noFile: "No file selected",
        noDocuments: "No documents uploaded yet.",
        noDocumentsFound: "No documents found.",
        thDocument: "Document",
        thType: "Type",
        thDate: "Uploaded",
        thStatus: "Status",
        allThDocument: "Document ID",
        allThName: "File Name",
        allThType: "Type",
        allThDate: "Uploaded",
        allThStatus: "Status",
        allThAction: "Action",
        openOCR: "Extract Text",
        loading: "Please wait...",
        uploadSuccess: "Document uploaded successfully.",
        ocrSuccess: "Text extraction completed.",
        loginSuccess: "Login successful.",
        registerSuccess: "Registration successful. Please login.",
        loginError: "Login failed. Check your email and password.",
        registerError: "Registration failed.",
        uploadError: "Document upload failed.",
        ocrError: "Text extraction failed.",
        networkError: "Cannot connect to the server. Check whether the backend is running.",
        selectDocument: "Please select a document type.",
        selectFile: "Please select a file.",
        noExtractedText: "No text was extracted from this document.",
        documentIdPlaceholder: "Enter your document ID",
        passwordPlaceholder: "Minimum 8 characters",
        fileNamePlaceholder: "No file selected",
        otherStatus: "Other",
        unknown: "Unknown"
    },

    ta: {
        loginTitle: "மீண்டும் வரவேற்கிறோம்",
        loginSubtitle: "உங்கள் கணக்கில் உள்நுழையவும்",
        registerTitle: "கணக்கை உருவாக்கவும்",
        registerSubtitle: "தொடங்க பதிவு செய்யவும்",
        loginButton: "உள்நுழைய",
        registerButton: "கணக்கை உருவாக்கவும்",
        noAccountText: "கணக்கு இல்லையா?",
        haveAccountText: "ஏற்கனவே கணக்கு உள்ளதா?",
        navDashboard: "முகப்பு",
        navUpload: "ஆவணத்தை பதிவேற்றவும்",
        navDocuments: "எனது ஆவணங்கள்",
        navOCR: "உரை பிரித்தெடுத்தல்",
        logoutText: "வெளியேறு",
        dashboard: "முகப்பு",
        upload: "ஆவணத்தை பதிவேற்றவும்",
        documents: "எனது ஆவணங்கள்",
        ocr: "உரை பிரித்தெடுத்தல்",
        welcome: "DocVerify AI-க்கு வரவேற்கிறோம்",
        dashboardDescription: "உங்கள் ஆவணங்களை நிர்வகிக்கவும்.",
        totalLabel: "மொத்த ஆவணங்கள்",
        verifiedLabel: "சரிபார்க்கப்பட்டவை",
        pendingLabel: "நிலுவையில் / மதிப்பாய்வு",
        failedLabel: "மற்ற நிலைகள்",
        recentTitle: "சமீபத்திய ஆவணங்கள்",
        recentSubtitle: "சமீபத்தில் பதிவேற்றிய ஆவணங்கள்",
        viewAllButton: "அனைத்தையும் காண்க",
        uploadHeading: "உங்கள் ஆவணத்தை பதிவேற்றவும்",
        uploadDescription: "ஆவண வகையை தேர்ந்தெடுத்து கோப்பை பதிவேற்றவும்.",
        documentTypeLabel: "ஆவண வகை",
        fileLabel: "ஆவணத்தை தேர்ந்தெடுக்கவும்",
        fileHint: "PDF அல்லது படக் கோப்பை தேர்ந்தெடுக்கவும்",
        uploadButton: "ஆவணத்தை பதிவேற்றவும்",
        documentsHeading: "எனது ஆவணங்கள்",
        documentsDescription: "நீங்கள் பதிவேற்றிய ஆவணங்களை காண்க.",
        addDocumentButton: "+ ஆவணத்தை சேர்க்கவும்",
        ocrHeading: "ஆவண உரை பிரித்தெடுத்தல்",
        ocrDescription: "OCR மூலம் ஆவணத்திலிருந்து உரையை பிரித்தெடுக்கவும்.",
        ocrDocumentLabel: "ஆவண ID",
        ocrLanguageLabel: "OCR மொழி",
        extractButton: "உரையை பிரித்தெடுக்கவும்",
        extractedTitle: "பிரித்தெடுக்கப்பட்ட உரை",
        printReportButton: "அறிக்கையை அச்சிடவும்",
        noFile: "கோப்பு தேர்ந்தெடுக்கப்படவில்லை",
        noDocuments: "இதுவரை ஆவணங்கள் பதிவேற்றப்படவில்லை.",
        noDocumentsFound: "ஆவணங்கள் எதுவும் இல்லை.",
        thDocument: "ஆவணம்",
        thType: "வகை",
        thDate: "பதிவேற்றிய தேதி",
        thStatus: "நிலை",
        allThDocument: "ஆவண ID",
        allThName: "கோப்பு பெயர்",
        allThType: "வகை",
        allThDate: "பதிவேற்றிய தேதி",
        allThStatus: "நிலை",
        allThAction: "செயல்",
        openOCR: "உரையை பிரித்தெடுக்கவும்",
        loading: "தயவுசெய்து காத்திருக்கவும்...",
        uploadSuccess: "ஆவணம் வெற்றிகரமாக பதிவேற்றப்பட்டது.",
        ocrSuccess: "உரை பிரித்தெடுத்தல் முடிந்தது.",
        loginSuccess: "உள்நுழைவு வெற்றிகரமாக முடிந்தது.",
        registerSuccess: "பதிவு வெற்றிகரமாக முடிந்தது. உள்நுழையவும்.",
        loginError: "உள்நுழைய முடியவில்லை. மின்னஞ்சல் மற்றும் கடவுச்சொல்லை சரிபார்க்கவும்.",
        registerError: "பதிவு செய்ய முடியவில்லை.",
        uploadError: "ஆவணத்தை பதிவேற்ற முடியவில்லை.",
        ocrError: "உரையை பிரித்தெடுக்க முடியவில்லை.",
        networkError: "சேவையகத்துடன் இணைக்க முடியவில்லை. Backend இயங்குகிறதா என சரிபார்க்கவும்.",
        selectDocument: "ஆவண வகையை தேர்ந்தெடுக்கவும்.",
        selectFile: "கோப்பை தேர்ந்தெடுக்கவும்.",
        noExtractedText: "இந்த ஆவணத்திலிருந்து உரை எதுவும் பிரித்தெடுக்கப்படவில்லை.",
        documentIdPlaceholder: "ஆவண ID-ஐ உள்ளிடவும்",
        passwordPlaceholder: "குறைந்தது 8 எழுத்துகள்",
        fileNamePlaceholder: "கோப்பு தேர்ந்தெடுக்கப்படவில்லை",
        otherStatus: "மற்றவை",
        unknown: "தெரியவில்லை"
    }
};

let currentLanguage = localStorage.getItem("siteLanguage") || "en";
let currentDocuments = [];

const $ = (id) => document.getElementById(id);

function t(key) {
    return translations[currentLanguage]?.[key] ||
           translations.en[key] ||
           key;
}

function showMessage(elementId, message, type = "error") {
    const element = $(elementId);
    element.textContent = message;
    element.className = `message ${type}`;
}

function clearMessage(elementId) {
    const element = $(elementId);
    element.textContent = "";
    element.className = "message";
}

function getUserId() {
    return localStorage.getItem("userId");
}

function getStoredUser() {
    return {
        userId: localStorage.getItem("userId"),
        fullName: localStorage.getItem("fullName"),
        email: localStorage.getItem("email"),
        preferredLanguage: localStorage.getItem("preferredLanguage")
    };
}

async function apiRequest(url, options = {}) {
    const response = await fetch(`${API_URL}${url}`, options);

    let data = {};

    try {
        data = await response.json();
    } catch {
        data = {};
    }

    if (!response.ok) {
        throw new Error(
            data.message ||
            data.error ||
            `Request failed (${response.status})`
        );
    }

    return data;
}

/* LANGUAGE */

function applyLanguage(language) {
    currentLanguage = language === "ta" ? "ta" : "en";

    localStorage.setItem("siteLanguage", currentLanguage);

    $("authLanguage").value = currentLanguage;
    $("appLanguage").value = currentLanguage;
    $("registerLanguage").value = currentLanguage;

    Object.keys(translations[currentLanguage]).forEach(key => {
        const element = $(key);

        if (element) {
            element.textContent = t(key);
        }
    });

    $("loginEmail").placeholder =
        currentLanguage === "ta" ? "மின்னஞ்சலை உள்ளிடவும்" : "Enter your email";

    $("loginPassword").placeholder =
        currentLanguage === "ta" ? "கடவுச்சொல்லை உள்ளிடவும்" : "Enter your password";

    $("registerName").placeholder =
        currentLanguage === "ta" ? "முழுப் பெயரை உள்ளிடவும்" : "Enter your full name";

    $("registerEmail").placeholder =
        currentLanguage === "ta" ? "மின்னஞ்சலை உள்ளிடவும்" : "Enter your email";

    $("registerPassword").placeholder = t("passwordPlaceholder");
    $("ocrDocumentId").placeholder = t("documentIdPlaceholder");

    $("brandDescription").textContent =
        currentLanguage === "ta"
            ? "செயற்கை நுண்ணறிவு அடிப்படையிலான பல ஆவண சரிபார்ப்பு அமைப்பு"
            : "Smart Multi-Document Verification System";

    $("welcomeText").textContent = t("welcome");

    updateProfile();
}

function updateProfile() {
    const user = getStoredUser();

    if (!user.userId) return;

    $("profileName").textContent = user.fullName || "User";
    $("profileEmail").textContent = user.email || "";
    $("profileInitial").textContent =
        (user.fullName || "U").trim().charAt(0).toUpperCase();

    $("dashboardWelcome").textContent =
        `${currentLanguage === "ta" ? "வணக்கம்" : "Welcome"}, ${user.fullName || "User"}!`;
}

/* AUTHENTICATION VIEW */

function showLogin() {
    $("loginForm").classList.remove("hidden");
    $("registerForm").classList.add("hidden");

    clearMessage("loginMessage");
    clearMessage("registerMessage");
}

function showRegister() {
    $("registerForm").classList.remove("hidden");
    $("loginForm").classList.add("hidden");

    clearMessage("loginMessage");
    clearMessage("registerMessage");
}

function showApplication() {
    $("authSection").classList.add("hidden");
    $("appSection").classList.remove("hidden");

    applyLanguage(
        localStorage.getItem("preferredLanguage") ||
        currentLanguage
    );

    updateProfile();
    navigateTo("dashboard");
    loadDocuments();
}

function logout() {
    localStorage.removeItem("userId");
    localStorage.removeItem("fullName");
    localStorage.removeItem("email");
    localStorage.removeItem("preferredLanguage");

    currentDocuments = [];

    $("appSection").classList.add("hidden");
    $("authSection").classList.remove("hidden");

    $("loginFormElement").reset();
    $("registerFormElement").reset();

    showLogin();
}

/* REGISTER */

$("registerFormElement").addEventListener("submit", async event => {
    event.preventDefault();

    clearMessage("registerMessage");

    const fullName = $("registerName").value.trim();
    const email = $("registerEmail").value.trim();
    const password = $("registerPassword").value;
    const preferredLanguage = $("registerLanguage").value;

    const button = $("registerButton");
    button.disabled = true;
    button.textContent = t("loading");

    try {
        const result = await apiRequest("/api/auth/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                fullName,
                email,
                password,
                preferredLanguage
            })
        });

        showMessage(
            "registerMessage",
            result.message || t("registerSuccess"),
            "success"
        );

        $("loginEmail").value = email;
        $("loginPassword").value = "";

        setTimeout(showLogin, 1200);

    } catch (error) {
        showMessage(
            "registerMessage",
            error.message || t("registerError")
        );
    } finally {
        button.disabled = false;
        button.textContent = t("registerButton");
    }
});

/* LOGIN */

$("loginFormElement").addEventListener("submit", async event => {
    event.preventDefault();

    clearMessage("loginMessage");

    const email = $("loginEmail").value.trim();
    const password = $("loginPassword").value;

    const button = $("loginButton");
    button.disabled = true;
    button.textContent = t("loading");

    try {
        const result = await apiRequest("/api/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email,
                password
            })
        });

        if (!result.userId) {
            throw new Error("Login response did not contain a user ID.");
        }

        localStorage.setItem("userId", result.userId);
        localStorage.setItem("fullName", result.fullName || "");
        localStorage.setItem("email", result.email || email);
        localStorage.setItem(
            "preferredLanguage",
            result.preferredLanguage || "en"
        );

        showMessage(
            "loginMessage",
            result.message || t("loginSuccess"),
            "success"
        );

        setTimeout(showApplication, 500);

    } catch (error) {
        showMessage(
            "loginMessage",
            error.message || t("loginError")
        );
    } finally {
        button.disabled = false;
        button.textContent = t("loginButton");
    }
});

/* PAGE NAVIGATION */

function navigateTo(page) {
    const pages = ["dashboard", "upload", "documents", "ocr"];

    if (!pages.includes(page)) return;

    pages.forEach(name => {
        $(`${name}Page`).classList.toggle(
            "hidden",
            name !== page
        );
    });

    document.querySelectorAll(".nav-item").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.page === page
        );
    });

    $("pageHeading").textContent = t(page);

    if (page === "documents" || page === "dashboard") {
        loadDocuments();
    }
}

document.querySelectorAll(".nav-item").forEach(button => {
    button.addEventListener("click", () => {
        navigateTo(button.dataset.page);
    });
});

document.querySelectorAll("[data-go]").forEach(button => {
    button.addEventListener("click", () => {
        navigateTo(button.dataset.go);
    });
});

/* DOCUMENT LIST */

async function loadDocuments() {
    const userId = getUserId();

    if (!userId) return;

    try {
        const result = await apiRequest(
            `/api/documents/user/${encodeURIComponent(userId)}`
        );

        currentDocuments = Array.isArray(result) ? result : [];

        renderDocuments();
        updateDashboard();

    } catch (error) {
        console.error("Document loading error:", error);

        currentDocuments = [];
        renderDocuments();
        updateDashboard();
    }
}

function getStatusClass(status) {
    const value = String(status || "").toUpperCase();

    if (["VERIFIED", "GENUINE", "AUTHENTIC"].includes(value)) {
        return "verified";
    }

    if (["CONFIRMED_FAKE", "INVALID", "REJECTED"].includes(value)) {
        return "failed";
    }

    return "";
}

function getStatusLabel(status) {
    return status || t("unknown");
}

function formatDate(date) {
    if (!date) return "-";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
        return "-";
    }

    return parsedDate.toLocaleDateString(
        currentLanguage === "ta" ? "ta-IN" : "en-IN"
    );
}

function renderDocuments() {
    const recentBody = $("recentDocumentsBody");
    const allBody = $("allDocumentsBody");

    if (currentDocuments.length === 0) {
        recentBody.innerHTML = `
            <tr>
                <td colspan="4" class="empty-state">${t("noDocuments")}</td>
            </tr>
        `;

        allBody.innerHTML = `
            <tr>
                <td colspan="6" class="empty-state">${t("noDocumentsFound")}</td>
            </tr>
        `;

        return;
    }

    recentBody.innerHTML = currentDocuments
        .slice(0, 5)
        .map(document => `
            <tr>
                <td>${escapeHTML(document.originalFileName || "-")}</td>
                <td>${escapeHTML(document.documentType || "-")}</td>
                <td>${formatDate(document.uploadedAt)}</td>
                <td>
                    <span class="status ${getStatusClass(document.status)}">
                        ${escapeHTML(getStatusLabel(document.status))}
                    </span>
                </td>
            </tr>
        `).join("");

    allBody.innerHTML = currentDocuments.map(document => `
        <tr>
            <td>${escapeHTML(document.documentId || "-")}</td>
            <td>${escapeHTML(document.originalFileName || "-")}</td>
            <td>${escapeHTML(document.documentType || "-")}</td>
            <td>${formatDate(document.uploadedAt)}</td>
            <td>
                <span class="status ${getStatusClass(document.status)}">
                    ${escapeHTML(getStatusLabel(document.status))}
                </span>
            </td>
            <td>
                <button class="action-btn"
                    data-document-id="${escapeHTML(document.documentId || "")}">
                    ${t("openOCR")}
                </button>
            </td>
        </tr>
    `).join("");

    allBody.querySelectorAll("[data-document-id]").forEach(button => {
        button.addEventListener("click", () => {
            $("ocrDocumentId").value = button.dataset.documentId;
            $("ocrResultArea").classList.add("hidden");
            navigateTo("ocr");
        });
    });
}

function updateDashboard() {
    const total = currentDocuments.length;

    const verified = currentDocuments.filter(document =>
        ["VERIFIED", "GENUINE", "AUTHENTIC"].includes(
            String(document.status || "").toUpperCase()
        )
    ).length;

    const pending = currentDocuments.filter(document =>
        ["UPLOADED", "PENDING", "PROCESSING", "NOT_VERIFIED", "REVIEW_REQUIRED"]
            .includes(String(document.status || "").toUpperCase())
    ).length;

    $("totalDocuments").textContent = total;
    $("verifiedDocuments").textContent = verified;
    $("pendingDocuments").textContent = pending;
    $("otherDocuments").textContent = total - verified - pending;
}

/* UPLOAD DOCUMENT */

$("documentFile").addEventListener("change", () => {
    const file = $("documentFile").files[0];

    $("fileName").textContent = file
        ? file.name
        : t("noFile");
});

$("uploadForm").addEventListener("submit", async event => {
    event.preventDefault();

    clearMessage("uploadMessage");

    const file = $("documentFile").files[0];
    const documentType = $("documentType").value;
    const userId = getUserId();

    if (!documentType) {
        showMessage("uploadMessage", t("selectDocument"));
        return;
    }

    if (!file) {
        showMessage("uploadMessage", t("selectFile"));
        return;
    }

    if (!userId) {
        showMessage("uploadMessage", "Please login again.");
        logout();
        return;
    }

    const formData = new FormData();

    formData.append("file", file);
    formData.append("documentType", documentType);
    formData.append("userId", userId);

    const button = $("uploadButton");
    button.disabled = true;
    button.textContent = t("loading");

    try {
        const result = await apiRequest("/api/documents/upload", {
            method: "POST",
            body: formData
        });

        const documentId = result.documentId;

        showMessage(
            "uploadMessage",
            `${result.message || t("uploadSuccess")} ${documentId ? "Document ID: " + documentId : ""}`,
            "success"
        );

        $("uploadForm").reset();
        $("fileName").textContent = t("noFile");

        await loadDocuments();

    } catch (error) {
        showMessage(
            "uploadMessage",
            error.message || t("uploadError")
        );
    } finally {
        button.disabled = false;
        button.textContent = t("uploadButton");
    }
});

/* OCR */

$("ocrForm").addEventListener("submit", async event => {
    event.preventDefault();

    clearMessage("ocrMessage");

    const documentId = $("ocrDocumentId").value.trim();
    const language = $("ocrLanguage").value;
    const userId = getUserId();

    if (!documentId) return;

    const button = $("extractButton");
    button.disabled = true;
    button.textContent = t("loading");

    $("ocrResultArea").classList.add("hidden");

    try {
        const url =
            `/api/ocr/${encodeURIComponent(documentId)}` +
            `?userId=${encodeURIComponent(userId)}` +
            `&language=${encodeURIComponent(language)}`;

        const result = await apiRequest(url, {
            method: "POST"
        });

        const extractedText = result.extractedText || "";

        $("extractedText").textContent =
            extractedText || t("noExtractedText");

        $("ocrResultArea").classList.remove("hidden");

        showMessage(
            "ocrMessage",
            result.message || t("ocrSuccess"),
            "success"
        );

    } catch (error) {
        showMessage(
            "ocrMessage",
            error.message || t("ocrError")
        );
    } finally {
        button.disabled = false;
        button.textContent = t("extractButton");
    }
});

/* PRINT OCR REPORT */

$("printReportButton").addEventListener("click", () => {
    const text = $("extractedText").textContent;

    const printWindow = window.open("", "_blank");

    if (!printWindow) {
        alert("Please allow pop-ups to print the report.");
        return;
    }

    const safeText = escapeHTML(text);

    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>DocVerify AI - OCR Report</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    padding: 35px;
                    color: #17233d;
                }
                h1 { color: #2457d6; }
                pre {
                    white-space: pre-wrap;
                    overflow-wrap: anywhere;
                    line-height: 1.7;
                    font-family: Arial, sans-serif;
                }
                .note {
                    color: #718096;
                    font-size: 12px;
                    margin-top: 25px;
                }
            </style>
        </head>
        <body>
            <h1>DocVerify AI</h1>
            <h2>Document OCR Report</h2>
            <p>Document ID: ${escapeHTML($("ocrDocumentId").value)}</p>
            <hr>
            <h3>Extracted Text</h3>
            <pre>${safeText}</pre>
            <p class="note">
                This report contains OCR-extracted text.
                Text extraction alone does not confirm document authenticity.
            </p>
        </body>
        </html>
    `);

    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
});

/* SECURITY: ESCAPE TEXT BEFORE DISPLAYING IT */

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

/* EVENT LISTENERS */

$("showRegister").addEventListener("click", event => {
    event.preventDefault();
    showRegister();
});

$("showLogin").addEventListener("click", event => {
    event.preventDefault();
    showLogin();
});

$("authLanguage").addEventListener("change", event => {
    applyLanguage(event.target.value);
});

$("appLanguage").addEventListener("change", event => {
    applyLanguage(event.target.value);
});

$("logoutButton").addEventListener("click", logout);

/* INITIAL APPLICATION CHECK */

document.addEventListener("DOMContentLoaded", () => {
    applyLanguage(currentLanguage);

    if (getUserId()) {
        showApplication();
    } else {
        $("authSection").classList.remove("hidden");
        $("appSection").classList.add("hidden");
        showLogin();
    }
});
