// ==================== NAVEGAÇÃO ENTRE PÁGINAS ====================

/**
 * Controla a exibição das diferentes "páginas" da aplicação
 * Como é uma single-page application, usamos overlays para mostrar/esconder seções
 */
function showPage(pageId) {
    // Esconde todas as páginas/overlays
    const overlays = document.querySelectorAll('.page-overlay, .dashboard-overlay');
    overlays.forEach(overlay => {
        overlay.classList.remove('active');
    });
    
    // Remove classe active da sidebar se estiver aberta
    const sidebar = document.querySelector('.sidebar');
    if (sidebar) {
        sidebar.classList.remove('active');
    }
    
    // Mostra a página solicitada
    if (pageId === 'home') {
        // Página inicial - não precisa fazer nada, apenas esconde os overlays
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (pageId === 'login') {
        document.getElementById('login-page').classList.add('active');
    } else if (pageId === 'checkout') {
        document.getElementById('checkout-page').classList.add('active');
    } else if (pageId === 'dashboard') {
        document.getElementById('dashboard-page').classList.add('active');
    }
}

// ==================== MENU MOBILE ====================

/**
 * Alterna a visibilidade do menu mobile na sidebar
 */
function toggleMobileMenu() {
    const sidebar = document.querySelector('.sidebar');
    if (sidebar) {
        sidebar.classList.toggle('active');
    }
}

// ==================== LOGIN / AUTH ====================

/**
 * Manipula o submit do formulário de login
 * @param {Event} event - Evento de submit do formulário
 */
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // Validação básica
    if (!email || !password) {
        alert('Por favor, preencha todos os campos!');
        return;
    }
    
    // Simulação de login bem-sucedido
    // Em um app real, aqui faria uma requisição para o backend
    console.log('Login solicitado:', { email, password });
    
    // Fecha a tela de login e abre o dashboard
    showPage('dashboard');
    
    // Limpa o formulário
    event.target.reset();
    
    // Feedback visual
    alert('Login realizado com sucesso! Bem-vindo ao ArtMaster! 🎨');
}

/**
 * Alterna entre modo login e modo cadastro
 * Em uma implementação completa, mostraria campos diferentes para cada modo
 */
function toggleAuthMode() {
    const authHeader = document.querySelector('.auth-header');
    const isLogin = authHeader.querySelector('h2').textContent === 'Bem-vindo de volta!';
    
    if (isLogin) {
        // Mudar para modo cadastro
        authHeader.querySelector('h2').textContent = 'Crie sua conta grátis!';
        authHeader.querySelector('p').textContent = 'Comece sua jornada artística hoje';
    } else {
        // Voltar para modo login
        authHeader.querySelector('h2').textContent = 'Bem-vindo de volta!';
        authHeader.querySelector('p').textContent = 'Faça login para acessar suas aulas';
    }
}

// ==================== CHECKOUT ====================

/**
 * Manipula o submit do formulário de checkout
 * @param {Event} event - Evento de submit do formulário
 */
function handleCheckout(event) {
    event.preventDefault();
    
    const email = document.getElementById('checkout-email').value;
    const cardNumber = document.getElementById('checkout-card').value;
    const expiry = document.getElementById('checkout-expiry').value;
    const cvv = document.getElementById('checkout-cvv').value;
    const name = document.getElementById('checkout-name').value;
    
    // Validação básica dos campos
    if (!email || !cardNumber || !expiry || !cvv || !name) {
        alert('Por favor, preencha todos os campos do cartão!');
        return;
    }
    
    // Validação simples do número do cartão (apenas verificação de formato)
    const cardDigits = cardNumber.replace(/\s/g, '');
    if (cardDigits.length !== 16 || isNaN(cardDigits)) {
        alert('Número do cartão inválido!');
        return;
    }
    
    // Simulação de processamento de pagamento
    console.log('Checkout solicitado:', {
        email,
        cardNumber: '****-****-****-' + cardDigits.slice(-4),
        expiry,
        cvv: '***',
        name
    });
    
    // Feedback visual de processamento
    const submitBtn = event.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processando...';
    submitBtn.disabled = true;
    
    // Simula delay de processamento
    setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Redireciona para o dashboard após "sucesso"
        showPage('dashboard');
        event.target.reset();
        
        alert('Assinatura realizada com sucesso! Bem-vindo ao ArtMaster! 🎉🎨');
    }, 2000);
}

// ==================== DASHBOARD ====================

/**
 * Alterna o status de conclusão de uma aula
 * @param {HTMLElement} button - Botão clicado
 */
function toggleComplete(button) {
    const icon = button.querySelector('i');
    
    if (icon.classList.contains('far')) {
        // Marcar como concluída
        icon.classList.remove('far');
        icon.classList.add('fas');
        button.innerHTML = '<i class="fas fa-check-circle"></i> Aula concluída';
        button.style.background = 'rgba(139, 92, 246, 0.2)';
        button.style.borderColor = 'var(--accent-primary)';
    } else {
        // Desmarcar
        icon.classList.remove('fas');
        icon.classList.add('far');
        button.innerHTML = '<i class="far fa-check-circle"></i> Marcar como concluída';
        button.style.background = '';
        button.style.borderColor = '';
    }
}

// ==================== PLAYER DE VÍDEO (SIMULADO) ====================

/**
 * Adiciona interatividade aos controles do player de vídeo
 * Em uma implementação real, integraria com a API do HTML5 Video ou YouTube/Vimeo
 */
document.addEventListener('DOMContentLoaded', function() {
    // Controles do player
    const playButtons = document.querySelectorAll('.controls-buttons button, .video-placeholder');
    
    playButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Simula play/pause
            const icon = this.querySelector('i');
            if (icon && icon.classList.contains('fa-play')) {
                icon.classList.remove('fa-play');
                icon.classList.add('fa-pause');
                console.log('Vídeo iniciado ▶️');
            }
        });
    });
    
    // Barra de progresso clicável
    const progressBar = document.querySelector('.progress-bar');
    if (progressBar) {
        progressBar.addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            const percent = ((e.clientX - rect.left) / rect.width) * 100;
            const progress = this.querySelector('.progress');
            progress.style.width = percent + '%';
            console.log('Progresso ajustado para:', Math.round(percent) + '%');
        });
    }
    
    // Itens da playlist clicáveis
    const playlistItems = document.querySelectorAll('.playlist-item');
    playlistItems.forEach(item => {
        item.addEventListener('click', function() {
            // Remove active de todos
            playlistItems.forEach(i => i.classList.remove('active'));
            // Adiciona active no clicado
            this.classList.add('active');
            
            // Atualiza título do vídeo (simulação)
            const title = this.querySelector('h4').textContent;
            const videoTitle = document.querySelector('.video-title');
            if (videoTitle) {
                videoTitle.textContent = title;
            }
            
            console.log('Aula selecionada:', title);
        });
    });
    
    // Navegação da sidebar
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            navItems.forEach(i => i.classList.remove('active'));
            this.classList.add('active');
        });
    });
});

// ==================== ANIMAÇÕES DE SCROLL ====================

/**
 * Adiciona animações de fade-in quando elementos entram na viewport
 */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Aplica animação aos cards quando a página carrega
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.benefit-card, .module-card, .pricing-card');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// ==================== MÁSCARAS DE INPUT (CHECKOUT) ====================

/**
 * Adiciona formatação automática nos campos do formulário de checkout
 */
document.addEventListener('DOMContentLoaded', function() {
    const cardInput = document.getElementById('checkout-card');
    const expiryInput = document.getElementById('checkout-expiry');
    const cvvInput = document.getElementById('checkout-cvv');
    
    // Máscara para número do cartão (formato: 0000 0000 0000 0000)
    if (cardInput) {
        cardInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            value = value.replace(/(\d{4})/g, '$1 ').trim();
            e.target.value = value.substring(0, 19);
        });
    }
    
    // Máscara para validade (MM/AA)
    if (expiryInput) {
        expiryInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.substring(0, 2) + '/' + value.substring(2, 4);
            }
            e.target.value = value.substring(0, 5);
        });
    }
    
    // Máscara para CVV (apenas números)
    if (cvvInput) {
        cvvInput.addEventListener('input', function(e) {
            e.target.value = e.target.value.replace(/\D/g, '').substring(0, 4);
        });
    }
});

// ==================== SMOOTH SCROLL PARA LINKS INTERNOS ====================

/**
 * Adiciona scroll suave para links âncora na página inicial
 */
document.addEventListener('DOMContentLoaded', function() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Ignora links vazios ou que são apenas #
            if (href === '#' || !href.startsWith('#')) return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// ==================== FECHAR OVERLAYS COM TECLA ESC ====================

/**
 * Permite fechar modais/overlays pressionando ESC
 */
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const activeOverlays = document.querySelectorAll('.page-overlay.active, .dashboard-overlay.active');
        
        // Não fecha o dashboard, apenas login e checkout
        activeOverlays.forEach(overlay => {
            if (overlay.id !== 'dashboard-page') {
                showPage('home');
            }
        });
    }
});

// ==================== CONSOLE WELCOME MESSAGE ====================

console.log('%c🎨 ArtMaster - Plataforma de Curso de Desenho', 'font-size: 20px; font-weight: bold; color: #8b5cf6;');
console.log('%cBem-vindo! A plataforma está pronta para uso.', 'font-size: 12px; color: #a1a1aa;');
console.log('%cDesenvolvido com HTML, CSS e JavaScript puro.', 'font-size: 12px; color: #71717a;');
