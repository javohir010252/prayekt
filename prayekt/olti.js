const fileInput = document.getElementById("va");
const preview = document.getElementById("preview");
let user = JSON.parse(localStorage.getItem("user"));


fileInput.addEventListener("change", () => {
  const file = fileInput.files[0];
  preview.innerHTML = "";

  if (file && file.type.startsWith("image/")) {
    const img = document.createElement("img");
    img.src = URL.createObjectURL(file);
    img.onload = () => URL.revokeObjectURL(img.src);
    preview.appendChild(img);
  } 
  else {
    preview.textContent = "Iltimos, rasm fayl tanlang!";
  }
});