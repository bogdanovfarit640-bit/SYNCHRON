// ========== БУРГЕР МЕНЮ ==========
document.addEventListener('DOMContentLoaded', function() {
    const burger = document.querySelector('.burger');
    const navContainer = document.querySelector('.nav-container');
    const nav = document.querySelector('.nav');
    
    if (burger && navContainer) {
        
        burger.addEventListener('click', function() {
            burger.classList.toggle('active');
            navContainer.classList.toggle('active');
            document.body.style.overflow = navContainer.classList.contains('active') ? 'hidden' : '';
        });
        
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                burger.classList.remove('active');
                navContainer.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }
    
    // ========== ФОН НАВИГАЦИИ ПРИ СКРОЛЛЕ ==========
    if (nav) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }
        });
    }
    
    // ========== АНИМАЦИЯ ПРИ СКРОЛЛЕ ==========
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    
    function isElementInViewport(el) {
        const rect = el.getBoundingClientRect();
        const windowHeight = window.innerHeight || document.documentElement.clientHeight;
        return rect.top <= windowHeight * 0.85 && rect.bottom >= 0;
    }
    
    function checkAnimations() {
        animatedElements.forEach(el => {
            if (isElementInViewport(el)) {
                el.classList.add('visible');
            }
        });
    }
    
    checkAnimations();
    window.addEventListener('scroll', checkAnimations);
    window.addEventListener('resize', checkAnimations);
    
    initPhotosessionSlider();
});

function initPhotosessionSlider() {
    const track = document.getElementById('photosessionSlider');
    if (!track) return;
    
    let isDragging = false;
    let startX, startTransform;
    let hasMoved = false;
    let animationFrame;
    
    const slides = Array.from(track.children);
    const slideCount = slides.length;
    for (let j = 0; j < 3; j++) {
        for (let i = 0; i < slideCount; i++) {
            const clone = slides[i].cloneNode(true);
            track.appendChild(clone);
        }
    }
    for (let j = 0; j < 3; j++) {
        for (let i = slideCount - 1; i >= 0; i--) {
            const clone = slides[i].cloneNode(true);
            track.insertBefore(clone, track.firstChild);
        }
    }
    
    const allSlides = Array.from(track.children);
    function getSlideWidth() {
        const slide = allSlides[0];
        const style = window.getComputedStyle(track);
        const gap = parseInt(style.gap) || 25;
        return slide.offsetWidth + gap;
    }
    
    let slideWidth = getSlideWidth();
    let currentPosition = -slideCount * slideWidth * 3; 
    let targetPosition = currentPosition;
    
    track.style.transform = `translateX(${currentPosition}px)`;
    function getCurrentX() {
        const transform = track.style.transform;
        const match = transform.match(/-?\d+\.?\d*/);
        return match ? parseFloat(match[0]) : 0;
    }
    
    // ПЛАВНАЯ АНИМАЦИЯ
    function animate() {
        if (!isDragging) {
            const diff = targetPosition - currentPosition;
            if (Math.abs(diff) > 0.5) {
                currentPosition += diff * 0.1;
                track.style.transform = `translateX(${currentPosition}px)`;
                animationFrame = requestAnimationFrame(animate);
            } else {
                currentPosition = targetPosition;
                track.style.transform = `translateX(${currentPosition}px)`;
            }
        }
    }
    function checkInfinite() {
        const x = getCurrentX();
        const minX = -(slideCount * 5) * slideWidth; 
        const maxX = -(slideCount * 1) * slideWidth; 
        if (x < minX) {
            targetPosition = -(slideCount * 3) * slideWidth;
            track.style.transition = 'none';
            track.style.transform = `translateX(${targetPosition}px)`;
            currentPosition = targetPosition;
            setTimeout(() => {
                track.style.transition = 'transform 0.3s ease';
            }, 10);
        }

        if (x > maxX) {
            targetPosition = -(slideCount * 5) * slideWidth;
            track.style.transition = 'none';
            track.style.transform = `translateX(${targetPosition}px)`;
            currentPosition = targetPosition;
            setTimeout(() => {
                track.style.transition = 'transform 0.3s ease';
            }, 10);
        }
    }
    
    track.addEventListener('mousedown', (e) => {
        isDragging = true;
        hasMoved = false;
        startX = e.pageX;
        startTransform = getCurrentX();
        track.style.transition = 'none';
        track.style.cursor = 'grabbing';
        cancelAnimationFrame(animationFrame);
        e.preventDefault();
    });
    
    track.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        e.preventDefault();
        
        const dx = e.pageX - startX;
        if (Math.abs(dx) > 3) hasMoved = true;
        
        const newX = startTransform + dx;
        track.style.transform = `translateX(${newX}px)`;
        currentPosition = newX;
    });
    
    track.addEventListener('mouseup', (e) => {
        if (!isDragging) return;
        isDragging = false;
        track.style.transition = 'transform 0.3s ease';
        track.style.cursor = 'grab';
        
        if (hasMoved) {
            const dx = e.pageX - startX;
            const threshold = 30;
            
            if (Math.abs(dx) > threshold) {
                if (dx > 0) {
                    targetPosition = startTransform + slideWidth;
                } else {
                    targetPosition = startTransform - slideWidth;
                }
                track.style.transform = `translateX(${targetPosition}px)`;
            } else {
                targetPosition = startTransform;
                track.style.transform = `translateX(${startTransform}px)`;
            }
        }
        
        checkInfinite();
        animationFrame = requestAnimationFrame(animate);
    });
    
    track.addEventListener('mouseleave', () => {
        if (isDragging) {
            isDragging = false;
            track.style.transition = 'transform 0.3s ease';
            track.style.cursor = 'grab';
            targetPosition = startTransform;
            track.style.transform = `translateX(${startTransform}px)`;
            checkInfinite();
            animationFrame = requestAnimationFrame(animate);
        }
    });
    track.addEventListener('touchstart', (e) => {
        isDragging = true;
        hasMoved = false;
        startX = e.touches[0].pageX;
        startTransform = getCurrentX();
        track.style.transition = 'none';
        cancelAnimationFrame(animationFrame);
        e.preventDefault();
    }, { passive: false });
    
    track.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        e.preventDefault();
        
        const dx = e.touches[0].pageX - startX;
        if (Math.abs(dx) > 3) hasMoved = true;
        
        const newX = startTransform + dx;
        track.style.transform = `translateX(${newX}px)`;
        currentPosition = newX;
    }, { passive: false });
    
    track.addEventListener('touchend', (e) => {
        if (!isDragging) return;
        isDragging = false;
        track.style.transition = 'transform 0.3s ease';
        
        if (hasMoved) {
            const dx = e.changedTouches[0].pageX - startX;
            const threshold = 30;
            
            if (Math.abs(dx) > threshold) {
                if (dx > 0) {
                    targetPosition = startTransform + slideWidth;
                } else {
                    targetPosition = startTransform - slideWidth;
                }
                track.style.transform = `translateX(${targetPosition}px)`;
            } else {
                targetPosition = startTransform;
                track.style.transform = `translateX(${startTransform}px)`;
            }
        }
        
        checkInfinite();
        animationFrame = requestAnimationFrame(animate);
    });
    
    window.addEventListener('resize', () => {
        slideWidth = getSlideWidth();
        targetPosition = -slideCount * slideWidth * 3;
        currentPosition = targetPosition;
        track.style.transition = 'none';
        track.style.transform = `translateX(${targetPosition}px)`;
    });
    
    track.style.cursor = 'grab';
    animationFrame = requestAnimationFrame(animate);
}

                        // ДЛЯ ОТПРАВКИ БД


// ========== ОТПРАВКА ФОРМЫ КОНТАКТОВ ==========
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const formData = new FormData(contactForm);
            const submitBtn = contactForm.querySelector('.btn');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = 'ОТПРАВКА...';
            submitBtn.disabled = true;
            
            try {
                const response = await fetch('assets/php/save_to_txt.php', {
                    method: 'POST',
                    body: formData
                });
                
                const result = await response.json();
                
                if (result.success) {
                    showNotification('Спасибо! Сообщение отправлено', 'success');
                    contactForm.reset();
                } else {
                    showNotification(result.errors.join(', '), 'error');
                }
            } catch (error) {
                console.error('Ошибка:', error);
                showNotification('Ошибка соединения с сервером', 'error');
            } finally {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        });
    }
});
// ========== УВЕДОМЛЕНИЯ ==========
function showNotification(text, type = 'success') {
    // УДАЛЯЕМ СТАРЫЕ УВЕДОМЛЕНИЯ
    const oldNotifications = document.querySelectorAll('.notification');
    oldNotifications.forEach(n => n.remove());
    
    // СОЗДАЕМ НОВОЕ
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    
    const message = document.createElement('span');
    message.className = 'notification__message';
    message.textContent = text;
    
    const closeBtn = document.createElement('button');
    closeBtn.className = 'notification__close';
    closeBtn.innerHTML = '×';
    closeBtn.addEventListener('click', () => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 400);
    });
    
    notification.appendChild(message);
    notification.appendChild(closeBtn);
    document.body.appendChild(notification);
    
    // ПОКАЗЫВАЕМ
    setTimeout(() => notification.classList.add('show'), 100);
    
    // АВТОМАТИЧЕСКОЕ СКРЫТИЕ
    setTimeout(() => {
        if (notification.parentNode) {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 400);
        }
    }, 5000);
}
// ========== СУПЕР-ПЛАВНАЯ ПРОКРУТКА ==========
document.addEventListener('DOMContentLoaded', function() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (!targetElement) return;
            
            const targetPosition = targetElement.offsetTop - 100;
            const startPosition = window.pageYOffset;
            const distance = targetPosition - startPosition;
            
            // КАСТОМНАЯ КРИВАЯ (EASE IN OUT CUBIC)
            const duration = 1200;
            let startTime = null;
            
            function animation(currentTime) {
                if (startTime === null) startTime = currentTime;
                const timeElapsed = currentTime - startTime;
                const progress = Math.min(timeElapsed / duration, 1);
                
                // EASE IN OUT CUBIC
                const easeProgress = progress < 0.5 
                    ? 4 * progress * progress * progress 
                    : 1 - Math.pow(-2 * progress + 2, 3) / 2;
                
                window.scrollTo(0, startPosition + (distance * easeProgress));
                
                if (timeElapsed < duration) {
                    requestAnimationFrame(animation);
                }
            }
            
            requestAnimationFrame(animation);
            
            // ЗАКРЫВАЕМ БУРГЕР
            const burger = document.querySelector('.burger');
            const navContainer = document.querySelector('.nav-container');
            if (burger && navContainer && navContainer.classList.contains('active')) {
                burger.classList.remove('active');
                navContainer.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });
});
// const facts = [
//     'Сняли более 500 свадеб',
//     'Работаем с 2015 года',
//     'Используем только профессиональную технику'
// ];
// document.querySelector('.random-fact').textContent = 
//     facts[Math.floor(Math.random() * facts.length)];






// ========== ОТПРАВКА ФОРМЫ ЧЕРЕЗ FORMSPREE ==========
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const formData = new FormData(contactForm);
            const submitBtn = contactForm.querySelector('.btn');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = 'ОТПРАВКА...';
            submitBtn.disabled = true;
            
            try {
                const response = await fetch(contactForm.action, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });
                
                const result = await response.json();
                
                if (response.ok) {
                    showNotification('Спасибо! Сообщение отправлено', 'success');
                    contactForm.reset();
                } else {
                    showNotification('Ошибка при отправке', 'error');
                }
            } catch (error) {
                console.error('Ошибка:', error);
                showNotification('Ошибка соединения с сервером', 'error');
            } finally {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        });
    }
});