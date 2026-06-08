/**
 * BIOGRAFIA INTERATIVA - Eduardo Marquez
 * Funcionalidades implementadas em Vanilla JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initReadMore();
    initScrollAnimation();
    initCounter();
    initContactForm();
});

/**
 * 1. MODO CLARO/ESCURO
 * Alterna entre temas dark e light e salva no localStorage
 */
function initTheme() {
    const themeToggle = document.querySelector('#theme-toggle');
    const body = document.body;
    const icon = themeToggle.querySelector('.icon');

    // Verifica preferência salva
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        body.classList.add('light-mode');
        icon.textContent = '☀️';
    }

    // Evento de clique
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('light-mode');
        
        const isLight = body.classList.contains('light-mode');
        localStorage.setItem('theme', isLight ? 'light' : 'dark');
        
        // Altera o ícone
        icon.textContent = isLight ? '☀️' : '🌙';
        
        // Feedback visual no console (boas práticas)
        console.log(`Tema alterado para: ${isLight ? 'Claro' : 'Escuro'}`);
    });
}

/**
 * 2. BOTÃO "VER MAIS"
 * Expande o texto da seção Sobre Mim
 */
function initReadMore() {
    const btnVerMais = document.querySelector('#btn-ver-mais');
    const textoExtra = document.querySelector('#texto-extra');

    if (btnVerMais && textoExtra) {
        btnVerMais.addEventListener('click', () => {
            textoExtra.classList.toggle('show');
            
            // Altera o texto do botão conforme o estado
            if (textoExtra.classList.contains('show')) {
                btnVerMais.textContent = 'Ver Menos';
            } else {
                btnVerMais.textContent = 'Ver Mais';
            }
        });
    }
}

/**
 * 3. ANIMAÇÃO AO SCROLL
 * Utiliza IntersectionObserver para revelar elementos
 */
function initScrollAnimation() {
    const reveals = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Uma vez animado, não precisamos mais observar
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15 // Dispara quando 15% do elemento estiver visível
    });

    reveals.forEach(reveal => {
        revealObserver.observe(reveal);
    });
}

/**
 * 4. CONTADOR AUTOMÁTICO
 * Anima números de 0 até o valor definido no data-target
 */
function initCounter() {
    const counters = document.querySelectorAll('.counter');
    const speed = 200; // Quanto maior, mais lento

    const animateCounters = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText;
                const increment = target / speed;

                const updateCount = () => {
                    const current = +counter.innerText;
                    if (current < target) {
                        counter.innerText = Math.ceil(current + increment);
                        setTimeout(updateCount, 1);
                    } else {
                        counter.innerText = target;
                    }
                };

                updateCount();
                observer.unobserve(counter); // Anima apenas uma vez
            }
        });
    };

    const counterObserver = new IntersectionObserver(animateCounters, {
        threshold: 0.5
    });

    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

/**
 * 5. MENSAGEM DINÂMICA NO FORMULÁRIO
 * Manipula o envio do formulário e exibe feedback
 */
function initContactForm() {
    const form = document.querySelector('#contact-form');
    const formMessage = document.querySelector('#form-message');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault(); // Impede o reload da página

            // Simulação de envio (já que o action está configurado)
            // Em um cenário real com fetch, enviaríamos os dados aqui.
            // Para esta atividade, focamos na interatividade do DOM.

            // Exibe mensagem de sucesso
            formMessage.textContent = 'Mensagem enviada com sucesso!';
            formMessage.className = 'alert alert-success mt-3';
            formMessage.style.display = 'block';

            // Limpa os campos
            form.reset();

            // Esconde a mensagem após 5 segundos
            setTimeout(() => {
                formMessage.style.opacity = '0';
                formMessage.style.transition = 'opacity 1s ease';
                setTimeout(() => {
                    formMessage.style.display = 'none';
                    formMessage.style.opacity = '1'; // Reseta para o próximo envio
                }, 1000);
            }, 4000);
        });
    }
}
