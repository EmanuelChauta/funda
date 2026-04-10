window.addEventListener('load', () => {
    const cargarSeccion = (url, id) => {
        fetch(url)
            .then(response => {
                if (!response.ok) throw new Error('No se pudo cargar: ' + url);
                return response.text();
            })
            .then(data => {
                const contenedor = document.getElementById(id);
                if (contenedor) {
                    contenedor.innerHTML = data;
                    // Re-ejecutamos la detección de scroll para el contenido nuevo
                    revelarElementos(); 
                }
            })
            .catch(error => console.error('Error en fetch:', error));
    };

    cargarSeccion('informacion/historia.html', 'cargar-historia');
    cargarSeccion('informacion/proposito.html', 'cargar-proposito');

    const splash = document.getElementById('splash');
    if (splash) {
        setTimeout(() => {
            splash.style.opacity = '0';
            splash.style.visibility = 'hidden';
            setTimeout(() => {
                splash.style.display = 'none';
            }, 800);
        }, 2500);
    }

    const revelarElementos = () => {
        const elementos = document.querySelectorAll('.bloque-seccion, .hero-content, .card');
        const tarjetasMito = document.querySelectorAll('.tarjeta-mito');
        const fotosGaleria = document.querySelectorAll('.foto-item');
        const videosGaleria = document.querySelectorAll('.video-item');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    // Delay stagger para elementos principales
                    const delay = index * 0.2;
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, delay * 1000);
                }
            });
        }, {
            threshold: 0.15 // Se activa cuando el 15% del elemento es visible
        });

        elementos.forEach(el => {
            // Estilo inicial: invisible y desplazado hacia abajo
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            observer.observe(el);
        });

        // Animación especial para tarjetas de mito con stagger más pronunciado
        const mitoObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    const delay = index * 0.3; // 0.3s delay entre cada tarjeta
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0) scale(1)';
                    }, delay * 1000);
                }
            });
        }, { threshold: 0.1 });

        tarjetasMito.forEach(tarjeta => {
            tarjeta.style.opacity = '0';
            tarjeta.style.transform = 'translateY(50px) scale(0.9)';
            tarjeta.style.transition = 'all 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
            mitoObserver.observe(tarjeta);
        });

        // Animación para fotos de galería
        const fotoObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    const delay = index * 0.15; // Delay más corto para galería
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0) scale(1)';
                    }, delay * 1000);
                }
            });
        }, { threshold: 0.1 });

        fotosGaleria.forEach(foto => {
            foto.style.opacity = '0';
            foto.style.transform = 'translateY(40px) scale(0.95)';
            foto.style.transition = 'all 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            fotoObserver.observe(foto);
        });

        // Animación para videos de galería
        const videoObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    const delay = index * 0.2;
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, delay * 1000);
                }
            });
        }, { threshold: 0.1 });

        videosGaleria.forEach(video => {
            video.style.opacity = '0';
            video.style.transform = 'translateY(30px)';
            video.style.transition = 'all 0.8s ease-out';
            videoObserver.observe(video);
        });
    };

    // Iniciamos la detección para los elementos que ya están en el HTML base
    revelarElementos();

    // 4. EFECTO PARALLAX PARA EL HERO
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            heroSection.style.backgroundPosition = `center ${rate}px`;
        });
    }
});