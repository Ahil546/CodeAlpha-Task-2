 // ==================== 1. STARS BACKGROUND SCRIPT ====================
        const canvas = document.getElementById('stars-canvas');
        const ctx = canvas.getContext('2d');
        let starsArray = [];
        const numberOfStars = 120;

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        class Star {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2 + 0.5;
                this.speedX = (Math.random() - 0.5) * 0.3;
                this.speedY = (Math.random() - 0.5) * 0.3;
                this.opacity = Math.random();
                this.fadeSpeed = Math.random() * 0.01 + 0.005;
            }
            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                if (this.x < 0 || this.x > canvas.width) this.speedX = -this.speedX;
                if (this.y < 0 || this.y > canvas.height) this.speedY = -this.speedY;

                this.opacity += this.fadeSpeed;
                if (this.opacity > 1 || this.opacity < 0.2) this.fadeSpeed = -this.fadeSpeed;
            }
            draw() {
                ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        function initStars() {
            starsArray = [];
            for (let i = 0; i < numberOfStars; i++) starsArray.push(new Star());
        }

        function animateStars() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            starsArray.forEach(star => { star.update(); star.draw(); });
            requestAnimationFrame(animateStars);
        }
        initStars();
        animateStars();

        // ==================== 2. CARD TILT ANIMATION ====================
        VanillaTilt.init(document.querySelectorAll(".gallery-item"), {
            max: 12,
            speed: 400,
            glare: true,
            "max-glare": 0.15,
            perspective: 1000
        });

        // ==================== 3. SECTION FILTERING LOGIC ====================
        const filterButtons = document.querySelectorAll('.filter-btn');
        const galleryItems = document.querySelectorAll('.gallery-item');

        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                const targetCategory = button.getAttribute('data-target');

                galleryItems.forEach(item => {
                    const itemCategory = item.getAttribute('data-category');
                    if (targetCategory === 'all' || itemCategory === targetCategory) {
                        item.classList.remove('hide');
                        item.classList.add('show');
                    } else {
                        item.classList.remove('show');
                        item.classList.add('hide');
                    }
                });
            });
        });

        // ==================== 4. ADVANCED LIGHTBOX SYSTEM ====================
        const lightbox = document.getElementById('lightbox');
        const lightboxImg = document.getElementById('lightbox-img');
        const lightboxCaption = document.getElementById('lightbox-caption');
        const closeLightbox = document.getElementById('close-lightbox');
        const prevBtn = document.getElementById('prev-btn');
        const nextBtn = document.getElementById('next-btn');
        
        let activeVisibleItems = [];
        let currentImgIndex = 0;

        function updateActiveItemsArray() {
            activeVisibleItems = Array.from(galleryItems).filter(item => !item.classList.contains('hide'));
        }

        function showImage(index) {
            if (activeVisibleItems.length === 0) return;
            if (index >= activeVisibleItems.length) index = 0;
            if (index < 0) index = activeVisibleItems.length - 1;
            
            currentImgIndex = index;
            const selectedItem = activeVisibleItems[currentImgIndex];
            const imgSrc = selectedItem.querySelector('img').getAttribute('src');
            const imgTitle = selectedItem.querySelector('.overlay-content h3').innerText;
            
            lightboxImg.setAttribute('src', imgSrc);
            lightboxCaption.innerText = imgTitle;
        }

        galleryItems.forEach(item => {
            item.addEventListener('click', () => {
                updateActiveItemsArray();
                currentImgIndex = activeVisibleItems.indexOf(item);
                
                lightbox.classList.add('active');
                showImage(currentImgIndex);
            });
        });

        closeLightbox.addEventListener('click', () => {
            lightbox.classList.remove('active');
        });

        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) lightbox.classList.remove('active');
        });

        nextBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            showImage(currentImgIndex + 1);
        });

        prevBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            showImage(currentImgIndex - 1);
        });

        document.addEventListener('keydown', (e) => {
            if (!lightbox.classList.contains('active')) return;
            if (e.key === 'ArrowRight') showImage(currentImgIndex + 1);
            if (e.key === 'ArrowLeft') showImage(currentImgIndex - 1);
            if (e.key === 'Escape') lightbox.classList.remove('active');
        });