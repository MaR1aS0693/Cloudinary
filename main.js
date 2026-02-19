const fileInput = document.getElementById("fileInput");
const uploadBtn = document.getElementById("uploadBtn");
const statusText = document.getElementById("status");
const preview = document.getElementById("preview");
const resultContainer = document.getElementById("resultContainer");

const cloudName = "dno0yja5q";
const uploadPreset = "fernanda_uptade";

let selectedFile = null;

fileInput.addEventListener("change", function () {
  const file = fileInput.files[0];

  if (!file) return;

  if (!file.type.startsWith("image/")) {
    alert("Solo se permiten imágenes.");
    fileInput.value = "";
    return;
  }

  selectedFile = file;

  const reader = new FileReader();
  reader.onload = function (e) {
    preview.src = e.target.result;
  };
  reader.readAsDataURL(file);
});

uploadBtn.addEventListener("click", function () {

  if (!selectedFile) {
    alert("Selecciona una imagen primero.");
    return;
  }

  uploadBtn.disabled = true;
  statusText.textContent = "Subiendo...";

  const formData = new FormData();
  formData.append("file", selectedFile);
  formData.append("upload_preset", uploadPreset);

  fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
    method: "POST",
    body: formData
  })
  .then(response => {
    if (!response.ok) {
      throw new Error("Error en la subida");
    }
    return response.json();
  })
  .then(data => {
    statusText.textContent = "Subida exitosa";

    resultContainer.innerHTML = `
      <p>URL:</p>
      <a href="${data.secure_url}" target="_blank">${data.secure_url}</a>
      <img src="${data.secure_url}" />
    `;
  })
  .catch(error => {
    console.error(error);
    statusText.textContent = "Error al subir la imagen";
  })
  .finally(() => {
    uploadBtn.disabled = false;
  });
});
