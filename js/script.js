const casesData = {
    1: {
        title: "Интернет-магазин премиум часов",
        category: "Веб-разработка",
        description: "Разработка современного интернет-магазина для продажи эксклюзивных швейцарских часов. Проект включал создание сложной системы фильтрации, интеграцию с системой бронирования и онлайн-примерки.",
        duration: "3 месяца",
        budget: "450 000 ₽",
        results: "Увеличение конверсии на 35%",
        technologies: ["React", "Node.js", "MongoDB", "Stripe API"],
        gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
    },
    2: {
        title: "Фитнес-приложение с AI-тренером",
        category: "Мобильная разработка",
        description: "Создание кроссплатформенного фитнес-приложения с искусственным интеллектом, который создает персонализированные тренировки и отслеживает прогресс пользователя.",
        duration: "6 месяцев",
        budget: "800 000 ₽",
        results: "50 000+ скачиваний в App Store",
        technologies: ["React Native", "Python", "TensorFlow", "Firebase"],
        gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
    },
    3: {
        title: "Ребрендинг кофейной сети",
        category: "Брендинг",
        description: "Полный ребрендинг сети кофеен с созданием новой айдентики, упаковки и дизайна интерьеров. Проект помог позиционировать бренд как премиальный.",
        duration: "2 месяца",
        budget: "300 000 ₽",
        results: "Рост выручки на 25%",
        technologies: ["Adobe Creative Suite", "3D Modeling", "Brand Strategy"],
        gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
    },
    4: {
        title: "Корпоративный портал для банка",
        category: "Веб-разработка",
        description: "Разработка защищенного корпоративного портала для внутреннего использования в крупном банке. Система включает модули документооборота, аналитики и коммуникации.",
        duration: "5 месяцев",
        budget: "1 200 000 ₽",
        results: "Сокращение времени обработки документов на 60%",
        technologies: ["Vue.js", "Java", "PostgreSQL", "Docker"],
        gradient: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)"
    },
    5: {
        title: "Приложение для доставки еды",
        category: "Мобильная разработка",
        description: "Создание многофункционального приложения для доставки еды с системой рекомендаций, отслеживанием заказов в реальном времени и интеграцией с ресторанами.",
        duration: "4 месяца",
        budget: "600 000 ₽",
        results: "15 000 активных пользователей в месяц",
        technologies: ["Flutter", "Node.js", "MongoDB", "Google Maps API"],
        gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)"
    },
    6: {
        title: "Айдентика для IT-стартапа",
        category: "Брендинг",
        description: "Разработка полного брендбука для технологического стартапа, включая логотип, цветовую палитру, типографику и дизайн-систему для digital-продуктов.",
        duration: "1 месяц",
        budget: "150 000 ₽",
        results: "Успешный запуск бренда на рынке",
        technologies: ["Figma", "Adobe Illustrator", "Brand Guidelines"],
        gradient: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)"
    }
};

class CounterAnimation {
    constructor() {
        this.counters = document.querySelectorAll('.stat-number');
        this.init();
    }

    init() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        });
        this.counters.forEach(counter => observer.observe(counter));
    }

    animateCounter(counter) {
        const target = parseInt(counter.dataset.target);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            counter.textContent = Math.floor(current);
        }, 16);
    }
}

class CasesFilter {
    constructor() {
        this.filterButtons = document.querySelectorAll('.filter-btn');
        this.caseCards = document.querySelectorAll('.case-card');
        this.init();
    }

    init() {
        this.filterButtons.forEach(button => {
            button.addEventListener('click', this.handleFilter.bind(this));
        });
    }

    handleFilter(e) {
        const filter = e.target.dataset.filter;

        this.filterButtons.forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');
        
        this.caseCards.forEach(card => {
            if (filter === 'all' || card.dataset.category === filter) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 100);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    }
}

class ScrollAnimations {
    constructor() {
        this.animatedElements = document.querySelectorAll('.reveal-on-scroll');
        this.init();
    }

    init() {
        this.setupIntersectionObserver();
        this.setupSmoothScroll();
    }

    setupIntersectionObserver() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                }
            });
        }, { threshold: 0.1 });

        this.animatedElements.forEach(el => observer.observe(el));
    }

    setupSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
}

// Валидация формы
class FormValidator {
    constructor(formId) {
        this.form = document.getElementById(formId);
        this.init();
    }

    init() {
        this.form.addEventListener('submit', this.handleSubmit.bind(this));

        const inputs = this.form.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', this.validateField.bind(this));
            input.addEventListener('input', this.clearError.bind(this));
        });
    }

    validateField(e) {
        const field = e.target;
        const value = field.value.trim();
        
        if (field.type === 'email') {
            if (!this.isValidEmail(value)) {
                this.showError(field, 'Введите корректный email');
            }
        } else if (field.required && !value) {
            this.showError(field, 'Это поле обязательно для заполнения');
        }
    }

    isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    showError(field, message) {
        field.classList.add('error');
        let errorElement = field.parentNode.querySelector('.error-message');
        
        if (!errorElement) {
            errorElement = document.createElement('div');
            errorElement.className = 'error-message';
            field.parentNode.appendChild(errorElement);
        }
        
        errorElement.textContent = message;
    }

    clearError(e) {
        const field = e.target;
        field.classList.remove('error');
        const errorElement = field.parentNode.querySelector('.error-message');
        
        if (errorElement) {
            errorElement.remove();
        }
    }

    handleSubmit(e) {
        e.preventDefault();
        const inputs = this.form.querySelectorAll('input, textarea');
        let isValid = true;
        
        inputs.forEach(input => {
            this.validateField({ target: input });
            if (input.classList.contains('error')) {
                isValid = false;
            }
        });
        
        if (isValid) {
            this.submitForm();
        }
    }

    submitForm() {
        alert('Сообщение успешно отправлено! Мы свяжемся с вами в ближайшее время.');
        this.form.reset();
    }
}

class ModalManager {
    constructor() {
        this.projectModal = document.getElementById('projectModal');
        this.caseModal = document.getElementById('caseModal');
        this.init();
    }

    init() {
        
        document.getElementById('openProjectModal').addEventListener('click', () => {
            this.openModal(this.projectModal);
        });

        // Закрытие модалок
        document.querySelectorAll('.close-modal').forEach(closeBtn => {
            closeBtn.addEventListener('click', () => {
                this.closeModals();
            });
        });

        // Закрытие по клику вне модалки
        window.addEventListener('click', (e) => {
            if (e.target === this.projectModal) {
                this.closeModals();
            }
            if (e.target === this.caseModal) {
                this.closeModals();
            }
        });

        document.querySelectorAll('.view-case').forEach(button => {
            button.addEventListener('click', (e) => {
                const caseId = e.target.dataset.case;
                this.openCaseModal(caseId);
            });
        });
    }

    openModal(modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    closeModals() {
        this.projectModal.style.display = 'none';
        this.caseModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    openCaseModal(caseId) {
        const caseData = casesData[caseId];
        if (!caseData) return;

        const modalBody = this.caseModal.querySelector('.case-modal-body');
        modalBody.innerHTML = this.generateCaseModalContent(caseData);
        
        this.openModal(this.caseModal);
    }

    generateCaseModalContent(caseData) {
        return `
            <div class="case-detail-header">
                <h2 class="case-detail-title">${caseData.title}</h2>
                <div class="case-detail-category">${caseData.category}</div>
            </div>
            <div class="case-detail-content">
                <div class="case-detail-image" style="background: ${caseData.gradient}">
                    ${caseData.title.split(' ')[0]}
                </div>
                <div class="case-detail-info">
                    <div class="case-detail-stats">
                        <div class="stat-box">
                            <span class="stat-value">${caseData.duration}</span>
                            <span class="stat-label">Срок реализации</span>
                        </div>
                        <div class="stat-box">
                            <span class="stat-value">${caseData.budget}</span>
                            <span class="stat-label">Бюджет проекта</span>
                        </div>
                        <div class="stat-box">
                            <span class="stat-value">${caseData.results.split(' ')[0]}</span>
                            <span class="stat-label">${caseData.results.split(' ').slice(1).join(' ')}</span>
                        </div>
                    </div>
                    <div class="case-detail-description">
                        <p>${caseData.description}</p>
                    </div>
                    <div class="case-tech-stack">
                        <h4>Технологии и инструменты:</h4>
                        <div class="tech-tags">
                            ${caseData.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
}


class ProjectFormValidator extends FormValidator {
    constructor(formId) {
        super(formId);
    }

    handleSubmit(e) {
        e.preventDefault();
        const inputs = this.form.querySelectorAll('input, textarea, select');
        let isValid = true;
        
        inputs.forEach(input => {
            if (input.required && !input.value.trim()) {
                this.showError(input, 'Это поле обязательно для заполнения');
                isValid = false;
            }
        });
        
        if (isValid) {
            this.submitProjectForm();
        }
    }

    submitProjectForm() {
        alert('Заявка на проект успешно отправлена! Наш менеджер свяжется с вами в течение 24 часов.');
        this.form.reset();
        modalManager.closeModals();
    }
}


    new CounterAnimation();
    new CasesFilter();
    new ScrollAnimations();
    new FormValidator('contact-form');
    new ProjectFormValidator('project-form');
    window.modalManager = new ModalManager();
    
    
    
   
