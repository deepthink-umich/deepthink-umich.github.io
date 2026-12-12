// 导航栏功能
document.addEventListener('DOMContentLoaded', function() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // 滚动时导航栏效果
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 汉堡菜单切换
    hamburger.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Toggle menu-active class for pointer-events control
        if (navMenu.classList.contains('active')) {
            navbar.classList.add('menu-active');
            document.body.style.overflow = 'hidden';
        } else {
            navbar.classList.remove('menu-active');
            document.body.style.overflow = '';
        }
    });

    // 点击导航链接时关闭移动菜单并平滑滚动
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            // 只对内部锚点链接阻止默认行为并使用平滑滚动
            if (targetId.startsWith('#')) {
                e.preventDefault();
                
                // 先关闭移动菜单，然后滚动
                const isMobileMenuOpen = hamburger.classList.contains('active');
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                navbar.classList.remove('menu-active');
                document.body.style.overflow = '';
                
                // 只在移动菜单打开时延迟，否则立即滚动
                if (isMobileMenuOpen) {
                    setTimeout(() => {
                        smoothScrollTo(targetId);
                    }, 50);
                } else {
                    smoothScrollTo(targetId);
                }
            } else {
                // 对外部链接，也要关闭移动菜单
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
                
                // 添加加载指示器（可选）
                this.style.opacity = '0.7';
            }
        });
        
        // 添加触摸反馈
        link.addEventListener('touchstart', function() {
            this.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
        });
        
        link.addEventListener('touchend', function() {
            setTimeout(() => {
                this.style.backgroundColor = '';
            }, 150);
        });
    });

    // 平滑滚动和活跃链接
    const sections = document.querySelectorAll('section[id]');
    
    function updateActiveNav() {
        const navbarHeight = navbar.offsetHeight; // 动态获取导航栏高度
        const scrollPos = window.scrollY + navbarHeight + 30; // 增加缓冲区
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => link.classList.remove('active'));
                const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }

    window.addEventListener('scroll', updateActiveNav);
    updateActiveNav(); // 初始调用

    // 联系表单处理
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // 获取表单数据
            const formData = new FormData(contactForm);
            const name = formData.get('name');
            const email = formData.get('email');
            const subject = formData.get('subject');
            const message = formData.get('message');
            
            // Simple form validation
            if (!name || !email || !subject || !message) {
                showNotification('Please fill in all required fields', 'error');
                return;
            }
            
            if (!isValidEmail(email)) {
                showNotification('Please enter a valid email address', 'error');
                return;
            }
            
            // Simulate form submission
            showNotification('Message sent successfully! I will get back to you soon.', 'success');
            contactForm.reset();
        });
    }

    // 邮箱验证函数
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // 通知显示函数
    function showNotification(message, type = 'info') {
        // 创建通知元素
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        `;

        // 添加通知样式
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 1.5rem;
            border-radius: 0.5rem;
            color: white;
            font-weight: 500;
            z-index: 10000;
            max-width: 400px;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 1rem;
            animation: slideInRight 0.3s ease-out;
            ${type === 'success' ? 'background: #10b981;' : ''}
            ${type === 'error' ? 'background: #ef4444;' : ''}
            ${type === 'info' ? 'background: #3b82f6;' : ''}
        `;

        // 关闭按钮样式
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.style.cssText = `
            background: none;
            border: none;
            color: white;
            font-size: 1.5rem;
            cursor: pointer;
            padding: 0;
            margin-left: 1rem;
        `;

        // 添加到页面
        document.body.appendChild(notification);

        // 关闭功能
        closeBtn.addEventListener('click', () => {
            notification.remove();
        });

        // 自动关闭
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 5000);
    }

    // 滚动动画观察器
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // 观察需要动画的元素
    const animateElements = document.querySelectorAll('.research-card, .publication-item, .teaching-card, .contact-item, .interest-item');
    animateElements.forEach(el => {
        observer.observe(el);
    });

    // 添加动画CSS类
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }

        .research-card,
        .publication-item,
        .teaching-card,
        .contact-item,
        .interest-item {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .research-card.animate-in,
        .publication-item.animate-in,
        .teaching-card.animate-in,
        .contact-item.animate-in,
        .interest-item.animate-in {
            opacity: 1;
            transform: translateY(0);
        }

        /* 为不同元素添加延迟 */
        .research-card:nth-child(2).animate-in {
            transition-delay: 0.1s;
        }
        .research-card:nth-child(3).animate-in {
            transition-delay: 0.2s;
        }
        .research-card:nth-child(4).animate-in {
            transition-delay: 0.3s;
        }

        .teaching-card:nth-child(2).animate-in {
            transition-delay: 0.1s;
        }
        .teaching-card:nth-child(3).animate-in {
            transition-delay: 0.2s;
        }

        .interest-item:nth-child(2).animate-in {
            transition-delay: 0.1s;
        }
        .interest-item:nth-child(3).animate-in {
            transition-delay: 0.2s;
        }
        .interest-item:nth-child(4).animate-in {
            transition-delay: 0.3s;
        }
        .interest-item:nth-child(5).animate-in {
            transition-delay: 0.4s;
        }
        .interest-item:nth-child(6).animate-in {
            transition-delay: 0.5s;
        }
    `;
    document.head.appendChild(style);

    // 返回顶部按钮
    const backToTopBtn = document.createElement('button');
    backToTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
    backToTopBtn.className = 'back-to-top';
    backToTopBtn.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        width: 3rem;
        height: 3rem;
        border-radius: 50%;
        background: var(--primary-color);
        color: white;
        border: none;
        cursor: pointer;
        display: none;
        align-items: center;
        justify-content: center;
        font-size: 1.2rem;
        box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        z-index: 1000;
    `;

    document.body.appendChild(backToTopBtn);

    // 显示/隐藏返回顶部按钮
    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            backToTopBtn.style.display = 'flex';
        } else {
            backToTopBtn.style.display = 'none';
        }
    });

    // 返回顶部功能
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // 鼠标悬停效果
    backToTopBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-2px) scale(1.1)';
        this.style.boxShadow = '0 6px 20px rgba(37, 99, 235, 0.4)';
    });

    backToTopBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
        this.style.boxShadow = '0 4px 12px rgba(37, 99, 235, 0.3)';
    });

    // 打字机效果（可选）
    function typeWriter(element, text, speed = 100) {
        let i = 0;
        element.innerHTML = '';
        
        function type() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        
        type();
    }

    // 为主标题添加打字机效果（可选，注释掉以禁用）
    // const heroTitle = document.querySelector('.hero-title');
    // if (heroTitle) {
    //     const originalText = heroTitle.textContent;
    //     typeWriter(heroTitle, originalText, 150);
    // }

    // 研究卡片悬停效果增强
    const researchCards = document.querySelectorAll('.research-card');
    researchCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // 社交链接悬停效果
    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.1)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // 出版物链接点击统计（可选）
    const pubLinks = document.querySelectorAll('.pub-link');
    pubLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // 这里可以添加点击统计代码
            console.log('Publication link clicked:', this.textContent.trim());
        });
    });

    // 移动设备优化
    function isMobileDevice() {
        return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || 
               window.innerWidth <= 768;
    }
    
    if (isMobileDevice()) {
        // 防止iOS Safari的橡皮筋效果
        document.addEventListener('touchmove', function(e) {
            if (navMenu.classList.contains('active')) {
                e.preventDefault();
            }
        }, { passive: false });
        
        // 处理iOS Safari的视口高度问题
        function setVH() {
            let vh = window.innerHeight * 0.01;
            document.documentElement.style.setProperty('--vh', `${vh}px`);
        }
        
        setVH();
        window.addEventListener('resize', setVH);
        window.addEventListener('orientationchange', setVH);
        
        // 改进触摸反馈
        document.addEventListener('touchstart', function() {}, { passive: true });
    }
    
    // 页面加载完成后的初始化
    setTimeout(() => {
        // 移除加载动画类（如果有的话）
        document.body.classList.add('loaded');
        
        // 检查导航栏高度并调整
        const actualNavHeight = navbar.offsetHeight;
        document.documentElement.style.setProperty('--navbar-height', `${actualNavHeight}px`);
    }, 100);

    // 键盘导航支持
    document.addEventListener('keydown', function(e) {
        // ESC键关闭移动菜单
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    
    // 点击菜单外部关闭菜单
    document.addEventListener('click', function(e) {
        if (navMenu.classList.contains('active') && 
            !navMenu.contains(e.target) && 
            !hamburger.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    
    // 触摸支持 - 防止意外点击
    let touchStartY = 0;
    document.addEventListener('touchstart', function(e) {
        touchStartY = e.touches[0].clientY;
    });
    
    document.addEventListener('touchend', function(e) {
        const touchEndY = e.changedTouches[0].clientY;
        const touchDiff = Math.abs(touchEndY - touchStartY);
        
        // 如果是滚动手势（移动距离 > 10px），不关闭菜单
        if (touchDiff > 10) return;
        
        if (navMenu.classList.contains('active') && 
            !navMenu.contains(e.target) && 
            !hamburger.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // 防抖函数用于优化滚动性能
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // 优化滚动事件处理
    const debouncedScrollHandler = debounce(function() {
        updateActiveNav();
        
        // 视差效果（可选）
        const scrolled = window.pageYOffset;
        const parallax = document.querySelector('.hero');
        if (parallax) {
            const speed = scrolled * 0.5;
            parallax.style.transform = `translateY(${speed}px)`;
        }
    }, 10);

    window.addEventListener('scroll', debouncedScrollHandler);
});

// 工具函数
function smoothScrollTo(target, duration = 300) {
    const targetElement = document.querySelector(target);
    if (!targetElement) return;

    const navbar = document.getElementById('navbar');
    const navbarHeight = navbar ? navbar.offsetHeight : 100; // 提高默认值
    const targetPosition = targetElement.offsetTop - navbarHeight - 20; // 增加缓冲区
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    let startTime = null;

    function animation(currentTime) {
        if (startTime === null) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const run = ease(timeElapsed, startPosition, distance, duration);
        window.scrollTo(0, run);
        if (timeElapsed < duration) requestAnimationFrame(animation);
    }

    function ease(t, b, c, d) {
        t /= d / 2;
        if (t < 1) return c / 2 * t * t + b;
        t--;
        return -c / 2 * (t * (t - 2) - 1) + b;
    }

    requestAnimationFrame(animation);
}

// 响应式图片加载
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// 初始化懒加载
document.addEventListener('DOMContentLoaded', lazyLoadImages);

// 性能监控（可选）
if ('performance' in window) {
    window.addEventListener('load', function() {
        setTimeout(function() {
            const perfData = performance.getEntriesByType('navigation')[0];
            console.log('Page load time:', perfData.loadEventEnd - perfData.loadEventStart, 'ms');
        }, 0);
    });
}

// Toggle News Details Function
function toggleNews(headerElement) {
    headerElement.classList.toggle('collapsed');
    
    // Add smooth animation
    const newsDetails = headerElement.nextElementSibling;
    if (newsDetails && newsDetails.classList.contains('news-details')) {
        if (headerElement.classList.contains('collapsed')) {
            newsDetails.style.maxHeight = '0';
            newsDetails.style.opacity = '0';
        } else {
            newsDetails.style.maxHeight = newsDetails.scrollHeight + 'px';
            newsDetails.style.opacity = '1';
        }
    }
}

// Research Tab Functions
function openResearchTab(tabIndex, options = {}) {
    const { shouldScroll = true, focusTab = false } = options;
    const tabs = Array.from(document.querySelectorAll('.research-tab'));
    const panels = Array.from(document.querySelectorAll('.research-panel'));
    const selectedKey = String(tabIndex);

    tabs.forEach(tab => {
        const isActive = tab.dataset.tab === selectedKey;
        tab.classList.toggle('active', isActive);
        tab.setAttribute('aria-selected', String(isActive));
        tab.tabIndex = isActive ? 0 : -1;

        if (isActive && focusTab) {
            tab.focus();
        }
    });

    panels.forEach(panel => {
        const isActive = panel.dataset.panel === selectedKey;
        panel.classList.toggle('active', isActive);
        panel.hidden = !isActive;
    });

    const selectedPanel = document.querySelector(`.research-panel[data-panel="${selectedKey}"]`);
    if (selectedPanel && shouldScroll) {
        selectedPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

function initializeResearchTabs() {
    const tabList = document.querySelector('.research-tabs');
    if (!tabList) return;

    const tabs = Array.from(tabList.querySelectorAll('.research-tab'));
    if (tabs.length === 0) return;

    tabs.forEach((tab, index) => {
        tab.addEventListener('click', function() {
            openResearchTab(tab.dataset.tab);
        });

        tab.addEventListener('keydown', function(event) {
            let targetIndex = null;

            if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
                targetIndex = (index + 1) % tabs.length;
            } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
                targetIndex = (index - 1 + tabs.length) % tabs.length;
            } else if (event.key === 'Home') {
                targetIndex = 0;
            } else if (event.key === 'End') {
                targetIndex = tabs.length - 1;
            }

            if (targetIndex === null) return;

            event.preventDefault();
            openResearchTab(tabs[targetIndex].dataset.tab, { shouldScroll: false, focusTab: true });
        });
    });

    const initialTab = tabs.find(tab => tab.classList.contains('active')) || tabs[0];
    openResearchTab(initialTab.dataset.tab, { shouldScroll: false });
}

function setResearchDisclosureState(toggle, panel, isExpanded) {
    toggle.setAttribute('aria-expanded', String(isExpanded));
    panel.hidden = !isExpanded;

    const label = isExpanded
        ? toggle.dataset.expandedLabel || 'Hide details'
        : toggle.dataset.collapsedLabel || 'Show details';
    const labelElement = toggle.querySelector('.science-disclosure-label');

    if (labelElement) {
        labelElement.textContent = label;
    }
}

function initializeResearchDisclosures() {
    const toggles = Array.from(document.querySelectorAll('.science-disclosure-toggle'));
    if (toggles.length === 0) return;

    toggles.forEach(toggle => {
        const panelId = toggle.getAttribute('aria-controls');
        const panel = panelId ? document.getElementById(panelId) : null;
        if (!panel) return;

        setResearchDisclosureState(toggle, panel, toggle.getAttribute('aria-expanded') === 'true');

        toggle.addEventListener('click', function() {
            const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
            setResearchDisclosureState(toggle, panel, !isExpanded);
        });
    });
}

// Photo Carousel Functions
let currentSlide = 0;
const slides = document.querySelectorAll('.carousel-slide');
const dots = document.querySelectorAll('.dot');

function showSlide(index) {
    // Wrap around if index is out of bounds
    if (index >= slides.length) {
        currentSlide = 0;
    } else if (index < 0) {
        currentSlide = slides.length - 1;
    } else {
        currentSlide = index;
    }
    
    // Update slides
    slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === currentSlide);
    });
    
    // Update dots
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
    });
}

function moveCarousel(direction) {
    showSlide(currentSlide + direction);
}

function goToSlide(index) {
    showSlide(index);
}

// Auto-play carousel every 5 seconds
let carouselInterval;

function startCarousel() {
    carouselInterval = setInterval(() => {
        moveCarousel(1);
    }, 5000);
}

function stopCarousel() {
    clearInterval(carouselInterval);
}

// Initialize carousel when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    if (slides.length > 0) {
        showSlide(0);
        startCarousel();
        
        // Pause on hover
        const carousel = document.querySelector('.photo-carousel');
        if (carousel) {
            carousel.addEventListener('mouseenter', stopCarousel);
            carousel.addEventListener('mouseleave', startCarousel);
        }
    }
});

// Initialize publication year sections on page load
document.addEventListener('DOMContentLoaded', function() {
    const publicationRoot = document.getElementById('publications-filter-root') || document.querySelector('.publications-timeline');
    if (!publicationRoot) return;

    const activeSections = publicationRoot.querySelectorAll('.year-section.active');
    activeSections.forEach(section => setYearSectionExpanded(section, true));
});

function setYearSectionExpanded(section, isExpanded) {
    section.classList.toggle('active', isExpanded);
}

function normalizePublicationAuthor(author) {
    const normalized = author
        .replace(/\*/g, '')
        .replace(/\((?:[^)]*correspond[^)]*)\)/gi, '')
        .replace(/[.;]+$/, '')
        .replace(/\s+/g, ' ')
        .trim();

    return normalized;
}

const PUBLICATION_VENUE_ORDER = [
    'neurips',
    'icml',
    'iclr',
    'aistats',
    'cvpr',
    'emnlp',
    'jmlr',
    'tmlr',
    'journal',
    'preprint',
    'workshop',
    'other-conference',
    'other'
];

const FALLBACK_PEOPLE_NAMES = [
    'Yida (Aiden) Pan',
    'Alec Xu',
    'Can Yaras',
    'Chanyong Jung',
    'Dogyoon Song',
    'Guangchen Li',
    'Hairong Ni',
    'Huijie Zhang',
    'Ismail Alkhouri',
    'Jade Byeon',
    'Jiahao Qiu',
    'Jinfan Zhou',
    'Jingjing Qian',
    'Jiyi Chen',
    'Justin Lee',
    'Lianghe Shi',
    'Liangzhao Chen',
    'Meng Wu',
    'Minzhe Guo',
    'Muhammad Ashiq',
    'Peng Wang',
    'Pengyu Li',
    'Qing Qu',
    'Saaketh Medepalli',
    'Shaowen Xiang',
    'Siyi Chen',
    'Soo-Min Kwon',
    'Wenda Li',
    'Wenxi Cai',
    'Xiang Li',
    'Xiao Li',
    'Xiaoyan Zhang',
    'Xinyu Lu',
    'Xiyuan Li',
    'Yanjin He',
    'Yifu Lu',
    'Yixiang Dai',
    'Yixuan Jia',
    'Yutong Wang',
    'Yuxiang Yang',
    'Zekai Zhang',
    'Zhen Qin',
    'Zhexin Wu',
    'Zifei Bai',
    'Zijian Huang'
];

function normalizePublicationVenueText(venueText) {
    const normalized = venueText.replace(/\s+/g, ' ').trim().replace(/\.$/, '');

    return normalized.replace(/\s+/g, ' ').trim();
}

function normalizePersonNameKey(name) {
    return name
        .replace(/\*/g, '')
        .replace(/\([^)]*\)/g, ' ')
        .replace(/[.']/g, '')
        .replace(/-/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
        .toLowerCase()
        .split(' ')
        .filter(token => token.length > 1)
        .join(' ');
}

function buildPeopleNameMap(names) {
    const nameMap = new Map();

    names.forEach(name => {
        const normalizedName = (name || '').replace(/\s+/g, ' ').trim();
        if (!normalizedName) return;

        const key = normalizePersonNameKey(normalizedName);
        if (!key || nameMap.has(key)) return;
        nameMap.set(key, normalizedName);
    });

    return nameMap;
}

async function loadPeopleNameMap() {
    const fallbackMap = buildPeopleNameMap(FALLBACK_PEOPLE_NAMES);

    try {
        const response = await fetch('people.html', { cache: 'no-store' });
        if (!response.ok) return fallbackMap;

        const html = await response.text();
        const parser = new DOMParser();
        const peopleDocument = parser.parseFromString(html, 'text/html');
        const extractedNames = Array.from(peopleDocument.querySelectorAll('.member-name, .pi-name'))
            .map(element => element.textContent.replace(/\s+/g, ' ').trim())
            .filter(Boolean);

        if (extractedNames.length === 0) return fallbackMap;
        return buildPeopleNameMap(extractedNames);
    } catch (error) {
        return fallbackMap;
    }
}

function classifyPublicationVenue(venueText) {
    const normalized = normalizePublicationVenueText(venueText);

    if (!normalized) {
        return { key: 'other', label: 'Other Venue', tone: 'other' };
    }

    if (/arxiv|^preprint\b/i.test(normalized)) {
        return { key: 'preprint', label: 'Preprint', tone: 'preprint' };
    }

    if (/journal of machine learning research|\bjmlr\b/i.test(normalized)) {
        return { key: 'jmlr', label: 'JMLR', tone: 'journal' };
    }

    if (/transactions on machine learning research|\btmlr\b/i.test(normalized)) {
        return { key: 'tmlr', label: 'TMLR', tone: 'journal' };
    }

    if (/neural information processing systems|\bneurips\b/i.test(normalized)) {
        return { key: 'neurips', label: 'NeurIPS', tone: 'top-conference' };
    }

    if (/international conference on machine learning|\bicml\b/i.test(normalized)) {
        return { key: 'icml', label: 'ICML', tone: 'top-conference' };
    }

    if (/international conference on learning representations|\biclr\b/i.test(normalized)) {
        return { key: 'iclr', label: 'ICLR', tone: 'top-conference' };
    }

    if (/artificial intelligence and statistics|\baistats\b/i.test(normalized)) {
        return { key: 'aistats', label: 'AISTATS', tone: 'top-conference' };
    }

    if (/computer vision and pattern recognition|\bcvpr\b/i.test(normalized)) {
        return { key: 'cvpr', label: 'CVPR', tone: 'top-conference' };
    }

    if (/empirical methods in natural language processing|\bemnlp\b/i.test(normalized)) {
        return { key: 'emnlp', label: 'EMNLP', tone: 'top-conference' };
    }

    if (/workshop/i.test(normalized)) {
        return { key: 'workshop', label: 'Workshop', tone: 'supporting' };
    }

    if (/(journal|transactions|letters|magazine|review|siam|ieee|iet|nano letters|apl|foundations of computational mathematics)/i.test(normalized)) {
        return { key: 'journal', label: 'Journal', tone: 'journal' };
    }

    if (/(conference|symposium|proceedings|icassp|cpal|spie)/i.test(normalized)) {
        return { key: 'other-conference', label: 'Other Conference', tone: 'conference' };
    }

    return { key: 'other', label: 'Other Venue', tone: 'other' };
}

function sortPublicationVenueKeys(keys, venueMap) {
    return keys.sort((left, right) => {
        const leftIndex = PUBLICATION_VENUE_ORDER.indexOf(left);
        const rightIndex = PUBLICATION_VENUE_ORDER.indexOf(right);
        const normalizedLeftIndex = leftIndex === -1 ? Number.MAX_SAFE_INTEGER : leftIndex;
        const normalizedRightIndex = rightIndex === -1 ? Number.MAX_SAFE_INTEGER : rightIndex;

        if (normalizedLeftIndex !== normalizedRightIndex) {
            return normalizedLeftIndex - normalizedRightIndex;
        }

        return (venueMap.get(left)?.label || left).localeCompare(venueMap.get(right)?.label || right);
    });
}

async function initializePublicationFilters() {
    const publicationRoot = document.getElementById('publications-filter-root');
    const collectionFilter = document.getElementById('publication-collection-filter');
    const authorFilter = document.getElementById('publication-author-filter');
    const venueFilter = document.getElementById('publication-venue-filter');
    const summaryElement = document.getElementById('publication-filter-summary');
    const emptyStateElement = document.getElementById('publication-filter-empty');

    if (!publicationRoot || !authorFilter || !venueFilter) return;

    const yearSections = Array.from(publicationRoot.querySelectorAll('.year-section'));
    const jumpLinks = Array.from(document.querySelectorAll('#publication-jump-links a[href^="#year-"]'));
    const publicationCards = Array.from(publicationRoot.querySelectorAll('.publication-card'));
    if (publicationCards.length === 0) return;
    const peopleNameMap = await loadPeopleNameMap();

    const collectionLabels = new Map();
    const collectionValues = [];
    yearSections.forEach(section => {
        const collection = section.id.replace(/^year-/, '');
        const label = (section.querySelector('.year-title')?.textContent || collection).replace(/\s+/g, ' ').trim();
        collectionLabels.set(collection, label);
        if (!collectionValues.includes(collection)) collectionValues.push(collection);
    });

    const authorSet = new Set();
    const venueMap = new Map();
    const cardMeta = new Map();

    publicationCards.forEach(card => {
        const section = card.closest('.year-section');
        const collection = section ? section.id.replace(/^year-/, '') : '';
        const authorsText = card.querySelector('.pub-authors')?.textContent || '';
        const authors = authorsText
            .split(',')
            .map(normalizePublicationAuthor)
            .filter(Boolean);
        const peopleAuthors = authors
            .map(author => peopleNameMap.get(normalizePersonNameKey(author)))
            .filter(Boolean);
        peopleAuthors.forEach(author => authorSet.add(author));

        const venueRaw = (card.querySelector('.pub-venue em')?.textContent || card.querySelector('.pub-venue')?.textContent || '')
            .replace(/\s+/g, ' ')
            .trim();
        const venueInfo = classifyPublicationVenue(venueRaw);
        const venueKey = venueInfo.key;
        if (venueKey && !venueMap.has(venueKey)) {
            venueMap.set(venueKey, venueInfo);
        }

        card.dataset.venueGroup = venueKey;

        cardMeta.set(card, { collection, authors: peopleAuthors, venueKey });
    });

    function populateFilterOptions(selectElement, values, labelMap) {
        while (selectElement.options.length > 1) {
            selectElement.remove(1);
        }

        values.forEach(value => {
            const option = document.createElement('option');
            option.value = value;
            const mappedLabel = labelMap ? labelMap.get(value) : null;
            option.textContent = mappedLabel?.label || mappedLabel || value;
            selectElement.appendChild(option);
        });
    }

    if (collectionFilter) populateFilterOptions(collectionFilter, collectionValues, collectionLabels);
    populateFilterOptions(authorFilter, Array.from(authorSet).sort((a, b) => a.localeCompare(b)));
    const sortedVenueKeys = sortPublicationVenueKeys(Array.from(venueMap.keys()), venueMap);
    populateFilterOptions(venueFilter, sortedVenueKeys, venueMap);

    function applyPublicationFilters() {
        const selectedCollection = collectionFilter ? collectionFilter.value : 'all';
        const selectedAuthor = authorFilter.value;
        const selectedVenue = venueFilter.value;

        const filtersActive =
            selectedCollection !== 'all' ||
            selectedAuthor !== 'all' ||
            selectedVenue !== 'all';

        publicationRoot.dataset.filtersActive = filtersActive ? 'true' : 'false';

        let visibleCount = 0;

        yearSections.forEach(section => {
            const sectionCards = Array.from(section.querySelectorAll('.publication-card'));
            let sectionVisibleCount = 0;

            sectionCards.forEach(card => {
                const metadata = cardMeta.get(card);
                if (!metadata) {
                    card.hidden = false;
                    sectionVisibleCount += 1;
                    visibleCount += 1;
                    return;
                }

                const matchesCollection = selectedCollection === 'all' || metadata.collection === selectedCollection;
                const matchesAuthor = selectedAuthor === 'all' || metadata.authors.includes(selectedAuthor);
                const matchesVenue = selectedVenue === 'all' || metadata.venueKey === selectedVenue;
                const isMatch = matchesCollection && matchesAuthor && matchesVenue;

                card.hidden = !isMatch;
                if (isMatch) {
                    sectionVisibleCount += 1;
                    visibleCount += 1;
                }
            });

            const hasMatches = sectionVisibleCount > 0;
            section.hidden = !hasMatches;
            setYearSectionExpanded(section, hasMatches);
        });

        jumpLinks.forEach(link => {
            const target = document.getElementById(link.getAttribute('href').slice(1));
            link.hidden = Boolean(target && target.hidden);
        });

        const visibleSections = yearSections.filter(section => !section.hidden);
        visibleSections.forEach(section => setYearSectionExpanded(section, true));

        if (summaryElement) {
            const activeFilters = [];
            if (selectedCollection !== 'all') activeFilters.push(collectionFilter.options[collectionFilter.selectedIndex].text);
            if (selectedAuthor !== 'all') activeFilters.push(authorFilter.options[authorFilter.selectedIndex].text);
            if (selectedVenue !== 'all') activeFilters.push(venueFilter.options[venueFilter.selectedIndex].text);

            const filterText = activeFilters.length > 0 ? ` (${activeFilters.join(' | ')})` : '';
            summaryElement.textContent = `Showing ${visibleCount} of ${publicationCards.length} publications${filterText}.`;
            summaryElement.hidden = !filtersActive;
        }

        if (emptyStateElement) {
            emptyStateElement.hidden = visibleCount !== 0;
        }
    }

    [collectionFilter, authorFilter, venueFilter].filter(Boolean).forEach(select =>
        select.addEventListener('change', applyPublicationFilters)
    );

    applyPublicationFilters();
}

document.addEventListener('DOMContentLoaded', initializeResearchTabs);
document.addEventListener('DOMContentLoaded', initializeResearchDisclosures);
function highlightPublicationVenueAcronyms() {
    document.querySelectorAll('#publications-filter-root .pub-venue em').forEach(em => {
        if (em.children.length > 0) return;
        const text = em.textContent;
        const match = text.match(/\(([A-Za-z][A-Za-z-]*(?:'\d{2})?)\)/);
        if (!match) return;
        const tag = document.createElement('strong');
        tag.className = 'pub-venue-tag';
        tag.textContent = match[0];
        em.textContent = '';
        em.append(text.slice(0, match.index), tag, text.slice(match.index + match[0].length));
    });
}

document.addEventListener('DOMContentLoaded', highlightPublicationVenueAcronyms);
document.addEventListener('DOMContentLoaded', initializePublicationFilters);

// Particles Background Animation

/* ===== Recent News: collapse older entries behind a "Show more" button ===== */
const NEWS_VISIBLE_COUNT = 8;

function initializeNewsShowMore() {
    const timeline = document.querySelector('.news-timeline');
    if (!timeline) return;

    // Split the timeline into the groups delimited by each section divider.
    const groups = [];
    Array.from(timeline.children).forEach(child => {
        if (child.classList.contains('news-divider')) {
            groups.push({ divider: child, items: [] });
        } else if (child.classList.contains('news-item') && groups.length) {
            groups[groups.length - 1].items.push(child);
        }
    });

    groups.forEach(group => {
        const hidden = group.items.slice(NEWS_VISIBLE_COUNT);
        if (hidden.length < 2) return;

        hidden.forEach(item => item.classList.add('news-item-hidden'));

        const label = group.divider.querySelector('.news-divider-label');
        const section = label ? label.textContent.trim() : 'this section';
        const collapsedText = `Show ${hidden.length} earlier entries`;

        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'news-show-more';
        button.setAttribute('aria-expanded', 'false');
        button.textContent = collapsedText;
        button.setAttribute('aria-label', `${collapsedText} under ${section}`);

        const row = document.createElement('div');
        row.className = 'news-item news-show-more-row';
        row.appendChild(button);
        group.items[group.items.length - 1].insertAdjacentElement('afterend', row);

        button.addEventListener('click', () => {
            const expanded = button.getAttribute('aria-expanded') === 'true';
            hidden.forEach(item => item.classList.toggle('news-item-hidden', expanded));
            button.setAttribute('aria-expanded', String(!expanded));
            button.textContent = expanded ? collapsedText : 'Show less';
            button.setAttribute(
                'aria-label',
                expanded ? `${collapsedText} under ${section}` : `Show fewer entries under ${section}`
            );
            if (expanded && typeof row.scrollIntoView === 'function') {
                row.scrollIntoView({ block: 'nearest' });
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', initializeNewsShowMore);

/* ===== X posts next to Recent News (collected by .github/workflows/x-feed.yml) ===== */
function createXLink(url, className, ...children) {
    const link = document.createElement('a');
    // Feed content comes from X, so only ever link to https addresses.
    if (/^https:\/\//.test(url)) link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    if (className) link.className = className;
    link.append(...children);
    return link;
}

function createXImage(src, alt, className) {
    const image = document.createElement('img');
    image.src = src;
    image.alt = alt;
    image.className = className;
    image.loading = 'lazy';
    image.referrerPolicy = 'no-referrer';
    // An avatar changed on X breaks the stored address until the next profile refresh.
    image.addEventListener('error', () => image.removeAttribute('src'), { once: true });
    return image;
}

// The text, X Article and media of one post, as nodes to append.
function createXPostBody(post, postUrl) {
    const nodes = [];
    if (post.text.length) {
        const text = document.createElement('p');
        text.className = 'x-post-text';
        text.dir = 'auto';
        post.text.forEach(part => {
            text.append(typeof part === 'string' ? part : createXLink(part.url, '', part.text));
        });
        nodes.push(text);
    }

    // A post that publishes an X Article: show the Article's title and opening lines.
    if (post.article) {
        const label = document.createElement('span');
        label.className = 'x-post-article-label';
        label.textContent = 'Article';
        const title = document.createElement('strong');
        title.className = 'x-post-article-title';
        title.textContent = post.article.title;
        const card = createXLink(postUrl, 'x-post-article', label, title);
        if (post.article.preview) {
            const preview = document.createElement('span');
            preview.className = 'x-post-article-preview';
            preview.textContent = post.article.preview;
            card.append(preview);
        }
        nodes.push(card);
    }

    if (post.media.length) {
        const media = document.createElement('div');
        media.className = post.media.length > 1 ? 'x-post-media x-post-media-grid' : 'x-post-media';
        post.media.forEach(item => {
            const isPhoto = item.type === 'photo';
            const image = createXImage(item.image, item.alt || (isPhoto ? 'Photo in this post' : 'Video in this post'), '');
            if (item.width && item.height) {
                image.width = item.width;
                image.height = item.height;
            }
            media.append(createXLink(postUrl, isPhoto ? '' : 'x-post-video', image));
        });
        nodes.push(media);
    }
    return nodes;
}

function createXPost(post, account, reposter) {
    const profileUrl = `https://x.com/${account.username}`;
    const postUrl = `${profileUrl}/status/${post.id}`;

    const article = document.createElement('article');
    article.className = 'x-post';

    if (reposter) {
        const icon = document.createElement('i');
        icon.className = 'fas fa-retweet';
        icon.setAttribute('aria-hidden', 'true');
        const repost = document.createElement('div');
        repost.className = 'x-post-repost';
        repost.append(icon, ' ', createXLink(`https://x.com/${reposter.username}`, '', reposter.name), ' reposted');
        article.append(repost);
    }

    const author = document.createElement('div');
    author.className = 'x-post-author';
    const name = document.createElement('span');
    name.className = 'x-post-name';
    name.textContent = account.name;
    const username = document.createElement('span');
    username.className = 'x-post-username';
    username.textContent = `@${account.username}`;
    author.append(createXLink(profileUrl, 'x-post-profile', createXImage(account.avatar, '', 'x-post-avatar'), name, username));
    article.append(author, ...createXPostBody(post, postUrl));

    // A thread (a long text split into replies to oneself): the later posts, folded.
    if (post.thread && post.thread.length) {
        const thread = document.createElement('div');
        thread.className = 'x-post-thread';
        thread.id = `x-thread-${post.id}`;
        thread.hidden = true;
        post.thread.forEach(item => {
            const part = document.createElement('div');
            part.className = 'x-post-thread-part';
            part.append(...createXPostBody(item, `${profileUrl}/status/${item.id}`));
            thread.append(part);
        });

        const more = post.thread.length === 1 ? '1 more post' : `${post.thread.length} more posts`;
        const label = document.createElement('span');
        label.textContent = `Show thread (${more})`;
        const icon = document.createElement('i');
        icon.className = 'fas fa-chevron-down';
        icon.setAttribute('aria-hidden', 'true');
        const toggle = document.createElement('button');
        toggle.type = 'button';
        toggle.className = 'x-post-thread-toggle';
        toggle.setAttribute('aria-controls', thread.id);
        toggle.setAttribute('aria-expanded', 'false');
        toggle.append(label, icon);
        toggle.addEventListener('click', () => {
            thread.hidden = !thread.hidden;
            toggle.setAttribute('aria-expanded', String(!thread.hidden));
            label.textContent = thread.hidden ? `Show thread (${more})` : 'Hide thread';
        });
        article.append(toggle, thread);
    }

    const footer = document.createElement('div');
    footer.className = 'x-post-footer';
    const time = document.createElement('time');
    time.dateTime = post.created_at;
    time.textContent = new Date(post.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
        + (post.edited ? ' (edited)' : '');
    footer.append(createXLink(postUrl, '', time), createXLink(postUrl, 'x-post-view', 'View on X'));
    article.append(footer);

    // X asks that the space around a post also opens it.
    article.addEventListener('click', event => {
        if (event.target.closest('a, button') || String(window.getSelection())) return;
        window.open(postUrl, '_blank', 'noopener');
    });
    return article;
}

// Show a panel beside the news, which then makes room for it.
function showSideFeed(panel) {
    panel.hidden = false;
    panel.closest('.news').classList.add('has-side-feeds');
}

async function initializeXFeed() {
    const panel = document.getElementById('x-feed');
    if (!panel) return;

    try {
        const response = await fetch(panel.dataset.feed);
        if (!response.ok) return;
        const feed = await response.json();

        const accounts = new Map(Object.values(feed.accounts).map(account => [account.id, account]));
        // A post reposted from outside the lab carries its author's profile itself.
        const authorOf = post => accounts.get(post.author_id) || post.author;
        const posts = feed.posts
            .filter(authorOf)
            .map(post => createXPost(post, authorOf(post), accounts.get(post.reposted_by)));
        if (!posts.length) return;

        panel.querySelector('.side-feed-posts').replaceChildren(...posts);
        showSideFeed(panel);
    } catch (error) {
        // Without the feed the panel stays hidden and the news keeps its full width.
        console.warn('X posts could not be loaded:', error);
    }
}

document.addEventListener('DOMContentLoaded', initializeXFeed);

/* ===== LinkedIn posts listed in linkedin-posts.txt, shown with LinkedIn's own embeds ===== */
const LINKEDIN_MAX_POSTS = 10;
const LINKEDIN_POST_HEIGHT = 650; // LinkedIn's embeds cannot report their height, so one is set
// Narrower than about 350px, LinkedIn wraps a post's Like, Comment and Share buttons onto two
// rows. So every post is laid out 360px wide, and scaled down where the panel is narrower.
const LINKEDIN_POST_WIDTH = 360;

// One line of linkedin-posts.txt: a post's link (or LinkedIn's embed code), then optionally
// a height in pixels for a post that would otherwise be cut off or leave empty space.
function parseLinkedInLine(line) {
    let text = line.trim();
    if (!text || text.startsWith('#')) return null;
    try {
        text = decodeURIComponent(text);
    } catch (error) {
        // Not URL-encoded: use the line as it is.
    }
    // .../feed/update/urn:li:activity:<id>, embed code, or .../posts/<name>_<words>-share-<id>-<code>
    const match = text.match(/urn:li:(activity|share|ugcPost):(\d{15,})/) || text.match(/[-_](activity|share|ugcPost)-(\d{15,})/);
    if (!match) return null;
    const [, type, id] = match;
    const height = text.match(/\s(\d{3,4})$/);
    return {
        urn: `urn:li:${type}:${id}`,
        id,
        height: height ? Math.min(Math.max(Number(height[1]), 200), 1600) : LINKEDIN_POST_HEIGHT,
    };
}

// LinkedIn's post ids grow with time, so the larger id is the newer post.
function compareLinkedInNewestFirst(a, b) {
    if (a.id.length !== b.id.length) return b.id.length - a.id.length;
    return a.id < b.id ? 1 : a.id > b.id ? -1 : 0;
}

function createLinkedInPost(entry) {
    const frame = document.createElement('iframe');
    // collapsed=1: long text is folded behind "...more", which suits the narrow panel.
    frame.src = `https://www.linkedin.com/embed/feed/update/${entry.urn}?collapsed=1`;
    // Inline, because the mobile styles give every iframe height: auto.
    frame.style.width = `${LINKEDIN_POST_WIDTH}px`;
    frame.style.height = `${entry.height}px`;
    frame.title = 'Post on LinkedIn';
    frame.loading = 'lazy';
    frame.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox');

    const post = document.createElement('div');
    post.className = 'linkedin-post';
    post.dataset.height = entry.height;
    post.append(frame);
    return post;
}

// Scale each post down to the width it has, when that is less than LINKEDIN_POST_WIDTH.
function fitLinkedInPosts(posts) {
    posts.querySelectorAll('.linkedin-post').forEach(post => {
        const scale = Math.min(1, post.clientWidth / LINKEDIN_POST_WIDTH);
        post.firstElementChild.style.transform = scale < 1 ? `scale(${scale})` : '';
        post.style.height = `${Math.ceil(post.dataset.height * scale)}px`;
    });
}

async function initializeLinkedInFeed() {
    const panel = document.getElementById('linkedin-feed');
    if (!panel) return;

    try {
        const response = await fetch(panel.dataset.feed);
        if (!response.ok) return;
        const seen = new Set();
        const entries = (await response.text())
            .split('\n')
            .map(parseLinkedInLine)
            .filter(entry => entry && !seen.has(entry.urn) && seen.add(entry.urn))
            .sort(compareLinkedInNewestFirst)
            .slice(0, LINKEDIN_MAX_POSTS);
        if (!entries.length) return;

        const posts = panel.querySelector('.side-feed-posts');
        posts.replaceChildren(...entries.map(createLinkedInPost));
        showSideFeed(panel);
        fitLinkedInPosts(posts);
        new ResizeObserver(() => fitLinkedInPosts(posts)).observe(posts);
    } catch (error) {
        console.warn('LinkedIn posts could not be loaded:', error);
    }
}

document.addEventListener('DOMContentLoaded', initializeLinkedInFeed);

(function() {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let animationId;
    
    // Set canvas size
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Particle class
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 0.5;
            this.vy = (Math.random() - 0.5) * 0.5;
            this.radius = Math.random() * 1.5 + 0.5;
        }
        
        update() {
            this.x += this.vx;
            this.y += this.vy;
            
            // Bounce off edges
            if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
            if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
            
            // Keep particles within bounds
            this.x = Math.max(0, Math.min(canvas.width, this.x));
            this.y = Math.max(0, Math.min(canvas.height, this.y));
        }
        
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
            ctx.fill();
        }
    }
    
    // Create particles
    const particleCount = Math.floor((canvas.width * canvas.height) / 15000);
    const particles = [];
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
    
    // Draw connecting lines between nearby particles
    function drawConnections() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                // Connect particles within 150px
                if (distance < 150) {
                    const opacity = (1 - distance / 150) * 0.3;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(255, 255, 255, ${opacity})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }
    }
    
    // Animation loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Update and draw particles
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });
        
        // Draw connections
        drawConnections();
        
        animationId = requestAnimationFrame(animate);
    }
    
    // Start animation
    animate();
    
    // Pause animation when page is not visible (performance optimization)
    document.addEventListener('visibilitychange', function() {
        if (document.hidden) {
            cancelAnimationFrame(animationId);
        } else {
            animate();
        }
    });
})();

// Light Particles Background Animation (white background, dark blue particles)
(function() {
    const canvasIds = ['particles-canvas-about', 'particles-canvas-join', 'particles-canvas-people', 'particles-canvas-publications'];
    
    canvasIds.forEach(canvasId => {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        let animationId;
        
        // Set canvas size
        function resizeCanvas() {
            const section = canvas.closest('section');
            if (section) {
                canvas.width = section.offsetWidth;
                canvas.height = section.offsetHeight;
            }
        }
        
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);
        
        // Particle class
        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.vx = (Math.random() - 0.5) * 0.5;
                this.vy = (Math.random() - 0.5) * 0.5;
                this.radius = Math.random() * 1.5 + 0.5;
            }
            
            update() {
                this.x += this.vx;
                this.y += this.vy;
                
                // Bounce off edges
                if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
                if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
                
                // Keep particles within bounds
                this.x = Math.max(0, Math.min(canvas.width, this.x));
                this.y = Math.max(0, Math.min(canvas.height, this.y));
            }
            
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(0, 39, 76, 0.8)'; // Dark blue particles
                ctx.fill();
            }
        }
        
        // Create particles
        const particleCount = Math.floor((canvas.width * canvas.height) / 15000);
        const particles = [];
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }
        
        // Draw connecting lines between nearby particles
        function drawConnections() {
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    
                    // Connect particles within 150px
                    if (distance < 150) {
                        const opacity = (1 - distance / 150) * 0.3;
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.strokeStyle = `rgba(0, 39, 76, ${opacity})`; // Dark blue lines
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                }
            }
        }
        
        // Animation loop
        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Update and draw particles
            particles.forEach(particle => {
                particle.update();
                particle.draw();
            });
            
            // Draw connections
            drawConnections();
            
            animationId = requestAnimationFrame(animate);
        }
        
        // Start animation
        animate();
        
        // Pause animation when page is not visible (performance optimization)
        document.addEventListener('visibilitychange', function() {
            if (document.hidden) {
                cancelAnimationFrame(animationId);
            } else {
                animate();
            }
        });
    });
})();

// Dark Particles Background Animation for Research Section (blue background, white particles)
(function() {
    const canvas = document.getElementById('particles-canvas-research');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let animationId;
    
    // Set canvas size
    function resizeCanvas() {
        const section = canvas.closest('section');
        if (section) {
            canvas.width = section.offsetWidth;
            canvas.height = section.offsetHeight;
        }
    }
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Particle class
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 0.5;
            this.vy = (Math.random() - 0.5) * 0.5;
            this.radius = Math.random() * 1.5 + 0.5;
        }
        
        update() {
            this.x += this.vx;
            this.y += this.vy;
            
            // Bounce off edges
            if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
            if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
            
            // Keep particles within bounds
            this.x = Math.max(0, Math.min(canvas.width, this.x));
            this.y = Math.max(0, Math.min(canvas.height, this.y));
        }
        
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(255, 255, 255, 0.8)'; // White particles
            ctx.fill();
        }
    }
    
    // Create particles
    const particleCount = Math.floor((canvas.width * canvas.height) / 15000);
    const particles = [];
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
    
    // Draw connecting lines between nearby particles
    function drawConnections() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                // Connect particles within 150px
                if (distance < 150) {
                    const opacity = (1 - distance / 150) * 0.3;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(255, 255, 255, ${opacity})`; // White lines
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }
    }
    
    // Animation loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Update and draw particles
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });
        
        // Draw connections
        drawConnections();
        
        animationId = requestAnimationFrame(animate);
    }
    
    // Start animation
    animate();
    
    // Pause animation when page is not visible (performance optimization)
    document.addEventListener('visibilitychange', function() {
        if (document.hidden) {
            cancelAnimationFrame(animationId);
        } else {
            animate();
        }
    });
})();

/* =========================
   Page Tracker (localStorage)
   - Tracks page view, section view, time on page
   - No external dependency
========================= */
(function pageTracker() {
  const STORAGE_KEY = "deepthink_page_tracker_v1";

  function nowISO() {
    return new Date().toISOString();
  }

  function safeParse(json, fallback) {
    try {
      const parsed = JSON.parse(json);
      // JSON.parse(null) returns null without throwing, so the catch never
      // fires for a missing key -- check the result before handing it back.
      return (parsed && typeof parsed === 'object') ? parsed : fallback;
    } catch { return fallback; }
  }

  function loadStore() {
    const store = safeParse(localStorage.getItem(STORAGE_KEY), {});
    if (!Array.isArray(store.sessions)) store.sessions = [];
    if (!Array.isArray(store.events)) store.events = [];
    return store;
  }

  function saveStore(store) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  }

  function pushEvent(type, payload = {}) {
    const store = loadStore();
    store.events.push({
      type,
      ts: nowISO(),
      path: location.pathname,
      url: location.href,
      referrer: document.referrer || null,
      ...payload
    });
    saveStore(store);
  }

  // Session start
  const sessionId = (crypto?.randomUUID?.() || String(Math.random()).slice(2));
  const startTs = Date.now();
  const store = loadStore();
  store.sessions.push({
    sessionId,
    startedAt: nowISO(),
    path: location.pathname,
    url: location.href
  });
  saveStore(store);

  // Page view
  pushEvent("page_view", {
    sessionId,
    title: document.title,
    userAgent: navigator.userAgent
  });

  // Track hash changes (e.g., clicking navbar #home)
  window.addEventListener("hashchange", () => {
    pushEvent("hash_change", {
      sessionId,
      hash: location.hash || "#"
    });
  });

  // Section tracking via IntersectionObserver
  const sections = Array.from(document.querySelectorAll("section[id]"));
  if (sections.length > 0 && "IntersectionObserver" in window) {
    const seen = new Set();

    const io = new IntersectionObserver((entries) => {
      // pick the most visible section
      const visible = entries
        .filter(e => e.isIntersecting)
        .sort((a, b) => (b.intersectionRatio || 0) - (a.intersectionRatio || 0))[0];

      if (!visible) return;

      const id = visible.target.id;
      if (!id) return;

      // Log first time a section becomes visible
      if (!seen.has(id)) {
        seen.add(id);
        pushEvent("section_view_first", { sessionId, sectionId: id });
      }

      // Also log every time it becomes the "primary" visible section
      pushEvent("section_view", {
        sessionId,
        sectionId: id,
        ratio: visible.intersectionRatio
      });
    }, {
      root: null,
      // trigger when ~55% visible
      threshold: [0.55]
    });

    sections.forEach(sec => io.observe(sec));
  }

  // Time on page (sent when leaving / background)
  function endSession(reason) {
    const durationMs = Date.now() - startTs;
    pushEvent("session_end", {
      sessionId,
      reason,
      durationMs
    });
  }

  // pagehide is more reliable than beforeunload on mobile
  window.addEventListener("pagehide", () => endSession("pagehide"), { once: true });

  // Also log when tab goes background
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") endSession("visibility_hidden");
  });

  // Optional: quick debug helper in console
  window.__pageTrackerDump = function () {
    return loadStore();
  };
})();
