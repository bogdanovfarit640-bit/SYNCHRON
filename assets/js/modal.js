// ========== МОДАЛЬНОЕ ОКНО КОНТАКТОВ ==========
document.addEventListener('DOMContentLoaded', function() {
    const openBtn = document.getElementById('openContactModal');
    const modal = document.getElementById('contactModal');
    const closeBtn = document.querySelector('.contact-modal__close');
    const overlay = document.querySelector('.contact-modal__overlay');
    
    if (!openBtn || !modal) return;
    
    
    openBtn.addEventListener('click', function() {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
    
    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    if (overlay) {
        overlay.addEventListener('click', function() {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        });
    }
    

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
});