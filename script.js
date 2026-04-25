function contatoWhats() {
  const numero = "556796602643";
  const mensagem = "Olá, vim do site. ";

  const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
  window.open(url, "_blank");
}

/* ANIMAÇÃO AO ROLAR */
const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
  const windowHeight = window.innerHeight;

  reveals.forEach(el => {
    const top = el.getBoundingClientRect().top;

    if (top < windowHeight - 50) {
      el.classList.add("active");
    }
  });
}


window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll); // 

let currentSlide = 0;
const slides = document.querySelectorAll('.slide');

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    
    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
}

function changeSlide(direction) {
    showSlide(currentSlide + direction);
}

// Auto-play de 4 segundos
setInterval(() => {
    changeSlide(1);
}, 4000);


/* botão prova de trabalho */

function moveTestimonial(direction) {
    const container = document.getElementById('testimonial-slider');
    const scrollAmount = 370; // Largura do card + gap
    container.scrollBy({
        left: direction * scrollAmount,
        behavior: 'smooth'
    });
}

/* rolagem */

// Configuração do Autoplay
const tempoTroca = 4000; // Tempo em milissegundos (4 segundos)
let autoplayInterval;

function startAutoplay() {
    autoplayInterval = setInterval(() => {
        const container = document.getElementById('testimonial-slider');
        
        // Verifica se o carrossel chegou ao fim para voltar ao início
        if (container.scrollLeft + container.offsetWidth >= container.scrollWidth) {
            container.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
            moveTestimonial(1); // Usa a função que você já criou
        }
    }, tempoTroca);
}

// Inicia o autoplay quando a página carrega
window.addEventListener('load', startAutoplay);

// Opcional: Para o autoplay quando o usuário coloca o mouse em cima (UX Premium)
const slider = document.getElementById('testimonial-slider');

slider.addEventListener('mouseenter', () => clearInterval(autoplayInterval));
slider.addEventListener('mouseleave', startAutoplay);