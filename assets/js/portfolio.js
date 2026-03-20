// ========== ПОРТФОЛИО ==========
document.addEventListener('DOMContentLoaded', function() {
    const portfolioGrid = document.getElementById('portfolioGrid');
    const filterBtns = document.querySelectorAll('.portfolio__filter-btn');
    const modal = document.getElementById('portfolioModal');
    const modalBody = document.getElementById('modalBody');
    const modalClose = document.querySelector('.modal__close');
    const modalOverlay = document.querySelector('.modal__overlay');
    
    let currentFilter = 'all';
    
    // ДАННЫЕ ПОРТФОЛИО
    const portfolioData = {
        wedding: {
            id: 'wedding',
            title: 'СВАДЕБНАЯ ИСТОРИЯ',
            author: 'П. КУЗНЕЦОВ',
            category: 'photo',
            type: 'gallery',
            cover: 'assets/img/пост/107.png',
            items: [
                { type: 'image', src: 'assets/img/семейное-фото/1.png' },
                { type: 'image', src: 'assets/img/семейное-фото/2.png' },
                { type: 'image', src: 'assets/img/семейное-фото/3.png' },
                { type: 'image', src: 'assets/img/семейное-фото/4.png' },
                { type: 'image', src: 'assets/img/семейное-фото/5.png' },
                { type: 'image', src: 'assets/img/семейное-фото/6.png' },

            ]
        },
        love: {
            id: 'love',
            title: 'ЛЮБОВНАЯ ИСТОРИЯ',
            author: 'С. ВАЛЕНЬКО',
            category: 'photo',
            type: 'gallery',
            cover: 'assets/img/пост/103.png',
            items: [
                { type: 'image', src: 'assets/img/свадебное-фото/1.png' },
                { type: 'image', src: 'assets/img/свадебное-фото/2.png' },
                { type: 'image', src: 'assets/img/свадебное-фото/3.png' }
            ]
        },
        personal: {
            id: 'personal',
            title: 'ПЕРСОНАЛЬНЫЕ ФОТОСЕССИИ',
            author: 'Д. БУРДАЧКИНА',
            category: 'photo',
            type: 'gallery',
            cover: 'assets/img/пост/108.png',
            items: [
                { type: 'image', src: 'assets/img/персональное-фото/1.png' },
                { type: 'image', src: 'assets/img/персональное-фото/2.png' },
                { type: 'image', src: 'assets/img/персональное-фото/3.png' },
                { type: 'image', src: 'assets/img/персональное-фото/5.png' },
                { type: 'image', src: 'assets/img/персональное-фото/6.png' },

                
            ]
        },
        school: {
            id: 'school',
            title: 'ШКОЛЬНЫЕ ФОТОСЕССИИ',
            author: 'О. ГРИГОРЬЕВА',
            category: 'photo',
            type: 'gallery',
            cover: 'assets/img/пост/109.png',
            items: [
                { type: 'image', src: 'assets/img/персональное-фото/7.png' },
                { type: 'image', src: 'assets/img/персональное-фото/8.png' },
                { type: 'image', src: 'assets/img/персональное-фото/9.png' },
            ]
        },
    
        documentary: {
            id: 'documentary',
            title: 'ДОКУМЕНТАЛЬНЫЕ ФИЛЬМЫ',
            author: 'О. КУЗНЕЦОВА',
            category: 'video',
            type: 'videos',
            cover: 'assets/img/пост/111.png',
            items: [
                { type: 'video', src: 'assets/video/1.mov', thumbnail: 'assets/video/3.png', title: 'Фильм 1' },
                { type: 'video', src: 'assets/video/1.mov', thumbnail: 'assets/video/4.png', title: 'Фильм 2' },
                { type: 'video', src: 'assets/video/1.mov', thumbnail: 'assets/video/5.png', title: 'Фильм 3' },
                { type: 'video', src: 'assets/video/1.mov', thumbnail: 'assets/video/6.png', title: 'Фильм 4' },
              
            ]
        },
        reportage: {
            id: 'reportage',
            title: 'РЕПОРТАЖНАЯ СЪЁМКА',
            author: 'О. КУЗНЕЦОВА',
            category: 'video',
            type: 'videos',
            cover: 'assets/img/пост/105.png',
            items: [
                { type: 'video', src: 'assets/video/portfolio/report1.mp4', thumbnail: 'assets/video/1.png', title: 'Репортаж 1' }

            ]
        },
        marketing: {
            id: 'marketing',
            title: 'МАРКЕТИНГ',
            author: 'О. КУЗНЕЦОВА',
            category: 'video',
            type: 'videos',
            cover: 'assets/img/пост/110.png',
            items: [
                { type: 'video', src: 'assets/video/5.mov', thumbnail: 'assets/video/8.png', title: 'Ролик 1' }
            ]
        },
        podcast: {
            id: 'podcast',
            title: 'ПОДКАСТ',
            author: 'О. КУЗНЕЦОВА',
            category: 'video',
            type: 'videos',
            cover: 'assets/img/пост/104.png',
            items: [
                { type: 'video', src: 'assets/video/1.mov', thumbnail: 'assets/video/1.jpg', title: 'Подкаст 1' },
                { type: 'video', src: 'assets/video/1.mov', thumbnail: 'assets/video/2.jpg', title: 'Подкаст 2' }
            ]
        }
    };
    
    // ФУНКЦИЯ ОТРИСОВКИ КАРТОЧЕК
    function renderPortfolio(filter) {
        let html = '';
        
        Object.values(portfolioData).forEach(item => {
            if (filter === 'all' || item.category === filter) {
                html += `
                    <div class="portfolio__card" data-id="${item.id}">
                        <img src="${item.cover}" alt="${item.title}" class="portfolio__card-image">
                    </div>
                `;
            }
        });
        
        portfolioGrid.innerHTML = html;
        
        document.querySelectorAll('.portfolio__card').forEach(card => {
            card.addEventListener('click', () => {
                const id = card.dataset.id;
                openModal(portfolioData[id]);
            });
        });
    }
    
    // ФУНКЦИЯ ОТКРЫТИЯ МОДАЛКИ
    function openModal(data) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        if (data.type === 'gallery') {
            showGallery(data);
        } else {
            showVideos(data);
        }
    }
    
    // ПОКАЗ ГАЛЕРЕИ (ВСЕ ФОТО ОДИНАКОВОГО РАЗМЕРА)
    function showGallery(data) {
        let galleryHtml = '<div class="modal__gallery-grid">';
        
        data.items.forEach(item => {
            galleryHtml += `
                <div class="modal__gallery-item">
                    <img src="${item.src}" alt="${data.title}">
                </div>
            `;
        });
        
        galleryHtml += '</div>';
        modalBody.innerHTML = galleryHtml;
    }
    
    // ПОКАЗ ВИДЕО
    function showVideos(data) {
        let videosHtml = '<div class="modal__videos">';
        
        data.items.forEach((item, index) => {
            videosHtml += `
                <div class="modal__video-card" data-video-index="${index}">
                    <img src="${item.thumbnail}" alt="${item.title}" class="modal__video-thumb">
                    <div class="modal__video-title">${item.title}</div>
                </div>
            `;
        });
        
        videosHtml += '</div>';
        modalBody.innerHTML = videosHtml;
        
        document.querySelectorAll('.modal__video-card').forEach(card => {
            card.addEventListener('click', (e) => {
                e.stopPropagation();
                const index = card.dataset.videoIndex;
                playVideo(data.items[index]);
            });
        });
    }
    
    // ВОСПРОИЗВЕДЕНИЕ ВИДЕО
    function playVideo(videoData) {
        modalBody.innerHTML = `
            <div class="modal__player">
                <video controls autoplay>
                    <source src="${videoData.src}" type="video/mp4">
                </video>
            </div>
        `;
    }
    
    // ЗАКРЫТИЕ МОДАЛКИ
    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
        
        const video = modalBody.querySelector('video');
        if (video) {
            video.pause();
        }
    }
    
    // ОБРАБОТЧИКИ ФИЛЬТРОВ
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            renderPortfolio(currentFilter);
        });
    });
    
    // ЗАКРЫТИЕ МОДАЛКИ
    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', closeModal);
    
    // ЗАКРЫТИЕ ПО ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
    
    // НАЧАЛЬНЫЙ РЕНДЕР
    renderPortfolio('all');
});













