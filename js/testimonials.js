// ========================================
// ELEMENTOS DO CARROSSEL
// ========================================

const testimonialsTrack = document.querySelector(".testimonials-track");
const testimonialCards = document.querySelectorAll(".testimonial-card");

const testimonialPrevButton = document.querySelector(".testimonial-arrow.prev");
const testimonialNextButton = document.querySelector(".testimonial-arrow.next");

// Índice do primeiro cartão exibido
let currentIndex = 0;

// Verifica se os elementos necessários existem
if (
  testimonialsTrack &&
  testimonialCards.length > 0 &&
  testimonialPrevButton &&
  testimonialNextButton
) {
  // ========================================
  // QUANTIDADE DE CARTÕES VISÍVEIS
  // ========================================

  function getVisibleCards() {
    if (window.innerWidth <= 768) {
      return 1;
    }

    if (window.innerWidth <= 1024) {
      return 2;
    }

    return 3;
  }

  // ========================================
  // ATUALIZAÇÃO DO CARROSSEL
  // ========================================

  function updateCarousel() {
    const cardWidth = testimonialCards[0].offsetWidth;
    const gap = 24;

    const visibleCards = getVisibleCards();

    // Calcula até onde o usuário pode avançar
    const maxIndex = Math.max(0, testimonialCards.length - visibleCards);

    // Impede que o índice ultrapasse os limites
    currentIndex = Math.min(currentIndex, maxIndex);

    // Calcula o deslocamento horizontal
    const offset = currentIndex * (cardWidth + gap);

    testimonialsTrack.style.transform = `translateX(-${offset}px)`;

    // Atualiza o estado dos botões
    testimonialPrevButton.disabled = currentIndex === 0;
    testimonialNextButton.disabled = currentIndex >= maxIndex;
  }

  // ========================================
  // AVANÇAR DEPOIMENTOS
  // ========================================

  testimonialNextButton.addEventListener("click", () => {
    const maxIndex = Math.max(0, testimonialCards.length - getVisibleCards());

    if (currentIndex < maxIndex) {
      currentIndex++;
      updateCarousel();
    }
  });

  // ========================================
  // VOLTAR DEPOIMENTOS
  // ========================================

  testimonialPrevButton.addEventListener("click", () => {
    if (currentIndex > 0) {
      currentIndex--;
      updateCarousel();
    }
  });

  // Recalcula as posições quando a tela muda
  window.addEventListener("resize", updateCarousel);

  // Configuração inicial
  updateCarousel();
}
