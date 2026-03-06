// ========== БЛОК ФОТО СО СЪЕМОК ==========
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.behind__card');
    const defaultText = document.getElementById('behindDefaultText');
    const dynamicText = document.getElementById('behindDynamicText');
    const behindTitle = document.querySelector('.behind__title');
    
    if (!cards.length || !defaultText || !dynamicText || !behindTitle) return;
    
    const originalTitle = behindTitle.textContent;
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const cardTitle = this.dataset.title;
            const cardText = this.dataset.text;
            
            // ЗАПОЛНЯЕМ ДИНАМИЧЕСКИЙ ТЕКСТ
            dynamicText.innerHTML = `
                <h3>${cardTitle}</h3>
                <p>${cardText}</p>
            `;
            
            // ПЕРЕКЛЮЧАЕМ КЛАССЫ
            defaultText.classList.add('hidden');
            dynamicText.classList.add('active');
        });
        
        card.addEventListener('mouseleave', function() {
            // ВОЗВРАЩАЕМ ОСНОВНОЙ ТЕКСТ
            defaultText.classList.remove('hidden');
            dynamicText.classList.remove('active');
        });
        
        card.addEventListener('click', function() {
            const portfolioId = this.dataset.portfolio;
            
            if (typeof openPortfolioModal === 'function') {
                openPortfolioModal(portfolioId);
            } else {
                const portfolioSection = document.querySelector('.portfolio');
                if (portfolioSection) {
                    portfolioSection.scrollIntoView({ behavior: 'smooth' });
                    
                    const filterBtn = document.querySelector(`[data-filter="${portfolioId}"]`);
                    if (filterBtn) {
                        setTimeout(() => {
                            filterBtn.click();
                        }, 500);
                    }
                }
            }
        });
    });
});