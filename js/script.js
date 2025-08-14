
document.addEventListener("DOMContentLoaded", function() {
    // Header Shadow cuando se hace scroll
    const header = document.querySelector('header');
    if (header) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 0) {
                header.classList.add('shadow');
            } else {
                header.classList.remove('shadow');
            }
        });
        console.log("Header shadow funcionalidad activada");
    }

    // Menu responsive
    const menuIcon = document.querySelector('#menu-icon');
    const navbar = document.querySelector('.navbar');
    
    if (menuIcon && navbar) {
        menuIcon.addEventListener('click', function() {
            navbar.classList.toggle('active');
        });
        console.log("Menu responsive activado");
    }

    // Cerrar menu al hacer scroll
    if (navbar) {
        window.addEventListener('scroll', function() {
            navbar.classList.remove('active');
        });
    }

    // Carrusel
    const track = document.querySelector(".carousel-track");
    const cards = document.querySelectorAll(".deconstructed-card");
    const prevBtn = document.querySelector(".carousel-button.prev");
    const nextBtn = document.querySelector(".carousel-button.next");
    const dotsContainer = document.querySelector(".dots-container");

    if (track && cards.length > 0 && prevBtn && nextBtn && dotsContainer) {
        console.log("Inicializando carousel...");
        
        let currentIndex = 0;
        const cardWidth = cards[0].offsetWidth;
        const cardMargin = 40;
        const totalCardWidth = cardWidth + cardMargin;

        // Crear dots
        cards.forEach((_, index) => {
            const dot = document.createElement("div");
            dot.classList.add("dot");
            if (index === 0) dot.classList.add("active");
            dot.addEventListener("click", () => goToCard(index));
            dotsContainer.appendChild(dot);
        });

        const dots = document.querySelectorAll(".dot");

        function goToCard(index) {
            index = Math.max(0, Math.min(index, cards.length - 1));
            currentIndex = index;
            updateCarousel();
        }

        function updateCarousel() {
            const translateX = -currentIndex * totalCardWidth;
            track.style.transform = `translateX(${translateX}px)`;

            dots.forEach((dot, index) => {
                dot.classList.toggle("active", index === currentIndex);
            });
        }

        // botones
        prevBtn.addEventListener("click", () => {
            goToCard(currentIndex - 1);
        });

        nextBtn.addEventListener("click", () => {
            goToCard(currentIndex + 1);
        });

        // tarjetas
        cards.forEach((card) => {
            card.addEventListener("mousemove", (e) => {
                const rect = card.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width;
                const y = (e.clientY - rect.top) / rect.height;
                const xDeg = (y - 0.5) * 8;
                const yDeg = (x - 0.5) * -8;
                card.style.transform = `perspective(1200px) rotateX(${xDeg}deg) rotateY(${yDeg}deg) scale(1.05)`;
            });

            card.addEventListener("mouseleave", () => {
                card.style.transform = "";
            });
        });

        updateCarousel();
        console.log("Carousel inicializado correctamente");
    } else {
        console.log("No se pudo inicializar el carousel - elementos faltantes");
    }

    const moduloCards = document.querySelectorAll(".container");
    
    if (moduloCards.length > 0) {
        console.log("Inicializando efectos 3D para módulos...");
        
        moduloCards.forEach((card) => {
            card.addEventListener("mousemove", function(e) {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const rotateX = (y / rect.height - 0.5) * 30;
                const rotateY = (x / rect.width - 0.5) * 30;
                
                card.style.setProperty("--xv", rotateX);
                card.style.setProperty("--yv", rotateY);
            });

            card.addEventListener("mouseleave", () => {
                card.style.setProperty("--xv", 0);
                card.style.setProperty("--yv", 0);
            });
        });
        
        console.log("Efectos 3D para módulos activados");
    }

    console.log("Todas las funcionalidades disponibles han sido inicializadas");
});
