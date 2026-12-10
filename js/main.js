// ========================================
// ELEMENTOS DO CARROSSEL
// ========================================

const track = document.querySelector(".services-track");
const prevButton = document.querySelector(".carousel-btn.prev");
const nextButton = document.querySelector(".carousel-btn.next");
const carousel = document.querySelector(".services-carousel");

// Verifica se todos os elementos necessários existem
if (track && prevButton && nextButton && carousel) {
  // ========================================
  // ATUALIZA O ESTADO DOS BOTÕES
  // ========================================

  function updateCarouselButtons() {
    const maxScroll = carousel.scrollWidth - carousel.clientWidth;

    // Desabilita o botão anterior quando estiver no início
    prevButton.disabled = carousel.scrollLeft <= 1;

    // Desabilita o próximo quando chegar ao final
    nextButton.disabled = carousel.scrollLeft >= maxScroll - 1;
  }

  // ========================================
  // MOVIMENTAÇÃO DO CARROSSEL
  // ========================================

  function moveCarousel(direction) {
    const firstCard = track.querySelector(".service-card");

    // Evita erros caso não existam cartões
    if (!firstCard) return;

    const cardWidth = firstCard.offsetWidth;
    const gap = 24;

    // Avança ou retorna a distância de um cartão
    carousel.scrollBy({
      left: direction * (cardWidth + gap),
      behavior: "smooth",
    });
  }

  // ========================================
  // EVENTOS DOS BOTÕES
  // ========================================

  prevButton.addEventListener("click", () => {
    moveCarousel(-1);
  });

  nextButton.addEventListener("click", () => {
    moveCarousel(1);
  });

  // Atualiza os botões conforme a posição da rolagem
  carousel.addEventListener("scroll", updateCarouselButtons);

  // Atualiza também quando a tela muda de tamanho
  window.addEventListener("resize", updateCarouselButtons);

  // Estado inicial dos botões
  updateCarouselButtons();
}
