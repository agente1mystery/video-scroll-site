// Reproduzir vídeo quando entra na tela
const container = document.querySelector('.video-container');
const controlPanel = document.querySelector('.control-panel');
const openPanelBtn = document.getElementById('openPanelBtn');
const togglePanelBtn = document.getElementById('togglePanelBtn');
const addVideoBtn = document.getElementById('addVideoBtn');
const videoUrlInput = document.getElementById('videoUrl');
const videoTitleInput = document.getElementById('videoTitle');
const videoDescriptionInput = document.getElementById('videoDescription');

// Função para criar um novo slide de vídeo
function createVideoSlide(url, title = 'Novo Vídeo', description = 'Vídeo adicionado dinamicamente') {
    const slide = document.createElement('div');
    slide.className = 'video-slide';
    slide.innerHTML = `
        <video src="${url}" loop muted playsinline></video>
        <div class="video-info">
            <h2>${title}</h2>
            <p>${description}</p>
        </div>
    `;
    return slide;
}

// Função para observar vídeos
function observeVideo(slide) {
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

    observer.observe(slide);
}

// Observar vídeos existentes
document.querySelectorAll('.video-slide').forEach(slide => {
    observeVideo(slide);
});

// Adicionar vídeo novo
addVideoBtn.addEventListener('click', () => {
    const url = videoUrlInput.value.trim();
    const title = videoTitleInput.value.trim() || 'Novo Vídeo';
    const description = videoDescriptionInput.value.trim() || 'Vídeo adicionado dinamicamente';

    if (!url) {
        alert('⚠️ Por favor, cole um link de vídeo válido!');
        videoUrlInput.focus();
        return;
    }

    // Validar se é um URL
    try {
        new URL(url);
    } catch (e) {
        alert('⚠️ URL inválida! Certifique-se de que comece com http:// ou https://');
        return;
    }

    // Criar e adicionar o novo slide
    const newSlide = createVideoSlide(url, title, description);
    container.appendChild(newSlide);
    observeVideo(newSlide);

    // Limpar campos
    videoUrlInput.value = '';
    videoTitleInput.value = '';
    videoDescriptionInput.value = '';

    // Mostrar notificação de sucesso
    showNotification('✅ Vídeo adicionado com sucesso!');

    // Rolar para o novo vídeo
    setTimeout(() => {
        container.scrollTop = container.scrollHeight;
    }, 300);
});

// Permitir adicionar vídeo com Enter
videoDescriptionInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addVideoBtn.click();
    }
});

// Abrir/Fechar painel
openPanelBtn.addEventListener('click', () => {
    controlPanel.classList.add('active');
    openPanelBtn.classList.add('hidden');
});

togglePanelBtn.addEventListener('click', () => {
    controlPanel.classList.remove('active');
    openPanelBtn.classList.remove('hidden');
});

// Função para mostrar notificação
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'success-notification';
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Detectar scroll e carregar mais vídeos se necessário
container.addEventListener('scroll', () => {
    const scrollPercentage = (container.scrollTop / (container.scrollHeight - container.clientHeight)) * 100;
    
    if (scrollPercentage > 80) {
        console.log('📺 Chegou perto do final - considere carregar mais vídeos');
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
console.log('💡 Clique no botão ⚙️ para adicionar seus vídeos!');
