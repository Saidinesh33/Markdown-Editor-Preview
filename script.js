const input = document.getElementById("markdownInput");
const preview = document.getElementById("preview");
const copyBtn = document.getElementById("copyBtn");
const downloadBtn = document.getElementById("downloadBtn");
const themeToggle = document.getElementById("themeToggle");

// Load saved content
input.value = localStorage.getItem("markdownContent") || "";

// Render markdown
function updatePreview() {
    preview.innerHTML = marked.parse(input.value);
    localStorage.setItem("markdownContent", input.value);
}

input.addEventListener("input", updatePreview);

// Copy to clipboard
copyBtn.onclick = () => {
    navigator.clipboard.writeText(input.value);
    alert("Copied!");
};

// Download as .md file
downloadBtn.onclick = () => {
    const blob = new Blob([input.value], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "document.md";
    a.click();
};

// Theme toggle
themeToggle.onclick = () => {
    document.body.classList.toggle("light");
};

updatePreview();
