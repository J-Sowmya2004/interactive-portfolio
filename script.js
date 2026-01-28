// Dark Mode
document.getElementById("toggleMode").onclick = () => {
  document.body.classList.toggle("dark");
};

// Lightbox
function openLightbox(img) {
  document.getElementById("lightbox").style.display = "flex";
  document.getElementById("lightboxImg").src = img.src;
}

function closeLightbox() {
  document.getElementById("lightbox").style.display = "none";
}

function openCertificate(img) {
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");

  lightbox.style.display = "flex";
  lightboxImg.src = img.src;
}

function closeCertificate() {
  document.getElementById("lightbox").style.display = "none";
}
