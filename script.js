// Reproduzir vídeo quando entra na tela
const videos = document.querySelectorAll('.video-slide video');
const container = document.querySelector('.video-container');

const observerOptions = {
    threshold: 0.5
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        const video = entry.target.querySelector('video');
        if (entry.isIntersecting) {
            video.play();
        } else {
            video.pause();
        }
    });
}, observerOptions);

document.querySelectorAll('.video-slide').forEach(slide => {
    observer.observe(slide);
});

// Detectar scroll e carregar mais vídeos se necessário
container.addEventListener('scroll', () => {
    const scrollPercentage = (container.scrollTop / (container.scrollHeight - container.clientHeight)) * 100;
    
    if (scrollPercentage > 80) {
        // Aqui você pode adicionar lógica para carregar mais vídeos dinamicamente
        console.log('Chegou perto do final - considere carregar mais vídeos');
    }
});

// Suporte a toque/swipe em dispositivos móveis
let touchStartY = 0;
let touchEndY = 0;

container.addEventListener('touchstart', (e) => {
    touchStartY = e.changedTouches[0].screenY;
}, false);

container.addEventListener('touchend', (e) => {
    touchEndY = e.changedTouches[0].screenY;
    handleSwipe();
}, false);

function handleSwipe() {
    if (touchStartY - touchEndY > 50) {
        // Swiped up
        container.scrollTop += window.innerHeight;
    } else if (touchEndY - touchStartY > 50) {
        // Swiped down
        container.scrollTop -= window.innerHeight;
    }
}

console.log('🎬 Video Scroll Site carregado com sucesso!');