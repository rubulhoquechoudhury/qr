const form = document.getElementById("qrForm");
const linkInput = document.getElementById("linkInput");
const result = document.getElementById("result");
const qrImage = document.getElementById("qrImage");
const downloadBtn = document.getElementById("downloadBtn");
const qr = new QRious({
  element: qrImage,
  size: 400,
  value: "",
  level: "M",
  background: "white",
  foreground: "black",
});

function normalizeUrl(value) {
  const trimmed = value.trim();
  if (!trimmed) return "";
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const url = normalizeUrl(linkInput.value);
  if (!url) return;

  qr.value = url;
  downloadBtn.href = qr.toDataURL("image/png");
  result.classList.remove("hidden");
});
