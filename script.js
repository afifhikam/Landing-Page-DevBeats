// Pilih tombol dan body
const tombolMode = document.querySelector("#tombol-mode");
const body = document.body;

// Tambahkan event listener toggle
tombolMode.addEventListener("click", () => {
  body.classList.toggle("dark-mode");
});
