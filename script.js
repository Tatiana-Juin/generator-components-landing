// Utilisation de 'load' garantit que tout le HTML est généré avant d'exécuter le script
window.addEventListener('load', () => {

    // 1. Initialiser les icônes Lucide
    if (window.lucide) {
        window.lucide.createIcons();
    }

    // 2. Cibler les éléments de manière sécurisée
    const menuBtn = document.getElementById('menu-btn') || document.querySelector('.mobile-menu-btn');
    const navbar = document.getElementById('navbar') || document.querySelector('nav');

    // 3. Écouteur d'événement pour le clic du menu
    if (menuBtn && navbar) {
        menuBtn.addEventListener('click', (e) => {
            e.preventDefault(); // Sécurité supplémentaire
            navbar.classList.toggle('active');

            // Changement de l'icône (on modifie juste l'attribut, pas tout le innerHTML)
            const icon = menuBtn.querySelector('i');
            if (icon) {
                icon.setAttribute('data-lucide', navbar.classList.contains('active') ? 'x' : 'menu');
            }

            // Recharger l'icône remplacée
            if (window.lucide) {
                window.lucide.createIcons();
            }
        });

        // 4. Fermer le menu lors d'un clic sur un lien
        const navLinks = navbar.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navbar.classList.remove('active');
                const icon = menuBtn.querySelector('i');
                if (icon) {
                    icon.setAttribute('data-lucide', 'menu');
                }
                if (window.lucide) {
                    window.lucide.createIcons();
                }
            });
        });
    } else {
        console.error("Erreur: Impossible de trouver le bouton du menu ou la navbar dans le HTML.");
    }

    // 5. Animation d'apparition au défilement
    const fadeElements = document.querySelectorAll('.fade-in');
    if (fadeElements.length > 0 && window.IntersectionObserver) {
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    obs.unobserve(entry.target); // Joue l'animation une seule fois
                }
            });
        }, { threshold: 0.1 });

        fadeElements.forEach(el => observer.observe(el));
    }
});