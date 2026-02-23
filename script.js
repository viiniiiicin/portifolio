// --- 1. Lógica do Menu Mobile ---
const menuBtn = document.getElementById('menu-btn');
const navLinks = document.getElementById('nav-links');
const links = document.querySelectorAll('.nav-links a');
const menuIcon = menuBtn.querySelector('i');

menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    
    if(navLinks.classList.contains('active')){
        menuIcon.classList.remove('fa-bars');
        menuIcon.classList.add('fa-times');
    } else {
        menuIcon.classList.remove('fa-times');
        menuIcon.classList.add('fa-bars');
    }
});

links.forEach(link => {
    link.addEventListener('click', () => {
        if(navLinks.classList.contains('active')) {
             navLinks.classList.remove('active');
             menuIcon.classList.remove('fa-times');
             menuIcon.classList.add('fa-bars');
        }
    });
});

// --- 2. Lógica de Animação no Scroll (Fade In) ---
// Seleciona todos os elementos com a classe 'reveal'
const reveals = document.querySelectorAll('.reveal');

// Cria o observador que verifica se o elemento apareceu na tela
const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        // Se o elemento estiver visível na tela
        if (entry.isIntersecting) {
            entry.target.classList.add('active'); // Adiciona a classe que faz aparecer
            // Opcional: descomente a linha abaixo se quiser que a animação aconteça apenas 1 vez
            // observer.unobserve(entry.target); 
        } else {
            // Remove a classe se sair da tela (faz a animação repetir ao rolar de novo)
            entry.target.classList.remove('active');
        }
    });
}, {
    rootMargin: "0px",
    threshold: 0.15 // O elemento aparece quando 15% dele estiver visível
});

// Aplica o observador a cada seção
reveals.forEach(reveal => {
    revealObserver.observe(reveal);
});