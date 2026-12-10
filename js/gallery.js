// ========================================
// ELEMENTO DA GALERIA
// ========================================

const galleryTrack = document.querySelector(".gallery-track");

// Verifica se a galeria existe
if (galleryTrack) {
  // ========================================
  // DUPLICAÇÃO DOS ITENS
  // ========================================

  // Duplica os cartões para criar o movimento contínuo
  // da animação definida no CSS.

  galleryTrack.innerHTML += galleryTrack.innerHTML;
}
