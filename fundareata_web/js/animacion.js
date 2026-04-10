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
        /**
         * Función genérica para crear observadores de intersección con efectos de entrada
         */
        const crearAnimacionEntrada = (selector, opcionesCustom = {}) => {
            const { 
                threshold = 0.1, 
                delayBase = 0.2, 
                y = '30px', 
                scale = '1', 
                transition = 'all 0.8s ease-out' 
            } = opcionesCustom;

            const elementos = document.querySelectorAll(selector);
            const observer = new IntersectionObserver((entries) => {
                entries.forEach((entry, index) => {
                    if (entry.isIntersecting) {
                        const delay = index * delayBase;
                        setTimeout(() => {
                            entry.target.style.opacity = '1';
                            entry.target.style.transform = 'translateY(0) scale(1)';
                        }, delay * 1000);
                        // Dejamos de observar una vez animado para optimizar recursos
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold });

            elementos.forEach(el => {
                el.style.opacity = '0';
                el.style.transform = `translateY(${y}) scale(${scale})`;
                el.style.transition = transition;
                observer.observe(el);
            });
        };

        // Configuración de animaciones para distintos componentes
        crearAnimacionEntrada('.bloque-seccion, .hero-content, .card', { 
            threshold: 0.15, 
            transition: 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)' 
        });

        crearAnimacionEntrada('.tarjeta-mito', { 
            delayBase: 0.3, y: '50px', scale: '0.9', 
            transition: 'all 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)' 
        });

        crearAnimacionEntrada('.foto-item', { 
            delayBase: 0.15, y: '40px', scale: '0.95', 
            transition: 'all 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)' 
        });

        crearAnimacionEntrada('.video-item', { delayBase: 0.2 });
    };

    // Iniciamos la detección para los elementos que ya están en el HTML base
    revelarElementos();

    // 4. EFECTO PARALLAX PARA EL HERO
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        window.addEventListener('scroll', () => {
            const scrolled = window.scrollY;
            const rate = scrolled * -0.5;
            heroSection.style.backgroundPosition = `center ${rate}px`;
        });
    }
});