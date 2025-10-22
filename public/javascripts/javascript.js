// Elements
        const menuBtn = document.getElementById('menuBtn');
        const downloadBtn = document.getElementById('downloadBtn');
        const closeBtn = document.getElementById('closeBtn');
        const backdrop = document.getElementById('backdrop');
        const offCanvas = document.getElementById('offCanvas');
        const body = document.body;

        // Open menu
        function openMenu() {
            offCanvas.classList.add('active');
            backdrop.classList.add('active');
            body.classList.add('menu-open');
        }

        // Close menu
        function closeMenu() {
            offCanvas.classList.remove('active');
            backdrop.classList.remove('active');
            body.classList.remove('menu-open');
        }

        // Event listeners
        menuBtn.addEventListener('click', openMenu);
        downloadBtn.addEventListener('click', openMenu);
        closeBtn.addEventListener('click', closeMenu);
        backdrop.addEventListener('click', closeMenu);

        // Close menu on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && offCanvas.classList.contains('active')) {
                closeMenu();
            }
        });

        // Smooth scroll for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });