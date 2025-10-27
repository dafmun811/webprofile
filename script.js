document.addEventListener('DOMContentLoaded', () => {

    const topNav = document.querySelector('.top-nav');

    // ==========================================================
    // OBSERVER 1: Untuk Highlight Menu Aktif (Sudah ada)
    // ==========================================================
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.top-nav nav a');

    const removeActiveClasses = () => {
        navLinks.forEach(link => {
            link.classList.remove('active');
        });
    };

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.4
    };

    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                removeActiveClasses();
                const sectionId = entry.target.id;
                const correspondingLink = document.querySelector(`.top-nav nav a[href="#${sectionId}"]`);
                if (correspondingLink) {
                    correspondingLink.classList.add('active');
                }
            }
        });
    };

    const sectionObserver = new IntersectionObserver(observerCallback, observerOptions);
    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    // ==========================================================
    // OBSERVER 2: Untuk Animasi Fade-in (BARU)
    // ==========================================================
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const fadeInOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Muncul saat 15% elemen terlihat
    };

    const fadeInCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Tambahkan kelas 'is-visible' untuk memicu animasi
                entry.target.classList.add('is-visible');
                
                // Hentikan pengamatan setelah animasi berjalan
                observer.unobserve(entry.target);
            }
        });
    };

    const fadeInObserver = new IntersectionObserver(fadeInCallback, fadeInOptions);
    
    fadeElements.forEach(el => {
        fadeInObserver.observe(el);
    });


    // ==========================================================
    // Click Handler untuk Scroll dengan Offset (Sudah ada)
    // ==========================================================
    navLinks.forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault(); 
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                const navHeight = topNav.offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = window.pageYOffset + targetPosition - navHeight;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});