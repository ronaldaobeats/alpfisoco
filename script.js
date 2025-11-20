let currentView = 'capture';
let isTransitioning = false;

// Notificação System
function showNotification(message, duration = 3000) {
    const notification = document.getElementById('notification');
    const notificationText = document.getElementById('notificationText');
    
    notificationText.textContent = message;
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, duration);
}

function smoothShowFAQ() {
    if (isTransitioning) return;
    
    isTransitioning = true;
    const container = document.getElementById('appContainer');
    
    setTimeout(() => {
        container.classList.add('show-faq');
        currentView = 'faq';
        isTransitioning = false;
        showNotification('Explore nossa abordagem sensorial');
    }, 50);
}

function smoothShowCapture() {
    if (isTransitioning) return;
    
    isTransitioning = true;
    const container = document.getElementById('appContainer');
    
    setTimeout(() => {
        container.classList.remove('show-faq');
        currentView = 'capture';
        isTransitioning = false;
        showNotification('Complete seu perfil sensorial');
    }, 50);
}

function toggleFAQ(element) {
    if (element.classList.contains('active')) {
        element.classList.remove('active');
        return;
    }
    
    document.querySelectorAll('.faq-item').forEach(item => {
        if (item !== element) {
            item.classList.remove('active');
        }
    });
    
    element.classList.add('active');
}

// Formatação automática do telefone brasileiro
function formatPhoneNumber(phone) {
    // Remove tudo que não é número
    const numbers = phone.replace(/\D/g, '');
    
    // Formata no padrão brasileiro: (41) 99999-9999
    if (numbers.length === 11) {
        return numbers.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
    } else if (numbers.length === 10) {
        return numbers.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
    }
    
    // Se não tiver o tamanho certo, retorna sem formatação
    return phone;
}

// Aplica a formatação enquanto digita
document.getElementById('whatsapp').addEventListener('input', function(e) {
    const input = e.target;
    const cursorPosition = input.selectionStart;
    const formatted = formatPhoneNumber(input.value);
    
    input.value = formatted;
    
    // Mantém a posição do cursor
    const diff = formatted.length - input.value.length;
    input.setSelectionRange(cursorPosition + diff, cursorPosition + diff);
});

// Validação do telefone
function validatePhone(phone) {
    const numbers = phone.replace(/\D/g, '');
    return numbers.length === 10 || numbers.length === 11;
}

// CORREÇÃO FINAL - WhatsApp funcionando 100%
document.getElementById('captureForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const submitBtn = document.getElementById('submitBtn');
    const btnText = document.getElementById('btnText');
    const originalText = btnText.textContent;
    
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const whatsapp = document.getElementById('whatsapp').value.trim();
    const experience = document.getElementById('experience').value;
    const frequency = document.getElementById('frequency').value;
    const profile = document.getElementById('profile').value;
    
    // Validações
    if (!name || !email || !whatsapp || !experience || !frequency || !profile) {
        showNotification('Preencha todos os campos para continuar', 4000);
        return;
    }
    
    if (!validatePhone(whatsapp)) {
        showNotification('Digite um WhatsApp válido com DDD (ex: 41 99999-9999)', 4000);
        return;
    }
    
    // Validação básica de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showNotification('Digite um e-mail válido', 4000);
        return;
    }
    
    // Loading state
    submitBtn.classList.add('loading');
    btnText.textContent = 'Criando jornada...';
    
    try {
        // Simula processamento
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        const experienceLabels = {
            'iniciante': 'Iniciante - Quero aprender',
            'intermediario': 'Intermediário - Já conheço o básico',
            'avancado': 'Avançado - Busco nuances',
            'expert': 'Expert - Procuro raridades'
        };
        
        const frequencyLabels = {
            'diario': 'Diariamente',
            'regular': 'Regularmente',
            'fds': 'Fins de semana',
            'social': 'Ocasiões especiais'
        };
        
        const profileLabels = {
            'suave': 'Suave & Delicado',
            'frutado': 'Frutado & Vibrante',
            'intenso': 'Intenso & Encorpado',
            'complexo': 'Complexo & Aventuroso',
            'surpresa': 'Surpreenda-me'
        };
        
        // CORREÇÃO: Mensagem formatada corretamente
        const message = `Olá! Sou ${name} e quero iniciar minha Jornada Sensorial.\n\n` +
                       `📧 ${email}\n` +
                       `📱 ${whatsapp}\n` +
                       `🎯 ${experienceLabels[experience]}\n` +
                       `⏰ ${frequencyLabels[frequency]}\n` +
                       `👅 ${profileLabels[profile]}\n\n` +
                       `Vamos descobrir meu café ideal!`;
        
        // CORREÇÃO: URL do WhatsApp 100% funcional
        // TROQUE ESTE NÚMERO PELO DA SUA EMPRESA:
        const whatsappNumber = "554187627267"; // ← TROQUE AQUI
        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
        
        console.log('URL do WhatsApp:', whatsappUrl); // Para debug
        
        // Abre o WhatsApp - CORREÇÃO FINAL
        window.location.href = whatsappUrl;
        
        showNotification('Redirecionando para WhatsApp...', 3000);
        btnText.textContent = 'Abrindo WhatsApp...';
        
        // Reset após um tempo caso o WhatsApp não abra
        setTimeout(() => {
            submitBtn.classList.remove('loading');
            btnText.textContent = originalText;
        }, 4000);
        
    } catch (error) {
        console.error('Erro no processo:', error);
        submitBtn.classList.remove('loading');
        btnText.textContent = 'Tentar Novamente';
        showNotification('Ocorreu um erro. Tente novamente.', 4000);
    }
});

document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('name').focus();
    
    // Animações iniciais
    setTimeout(() => {
        showNotification('Bem-vindo à sua jornada sensorial', 3000);
    }, 1000);
});

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && currentView === 'faq') {
        smoothShowCapture();
    }
});