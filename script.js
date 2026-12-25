// Funcionalidad para el menú hamburguesa en dispositivos móviles
        const mobileMenu = document.getElementById('mobile-menu');
        const navLinks = document.querySelector('.nav-links');

        mobileMenu.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        // Ocultar el menú al hacer clic en un enlace (en móvil)
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
// Simulación básica de envío de formulario con JavaScript
        const contactForm = document.getElementById('contactForm');
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            alert(`¡Gracias ${name}! Tu mensaje ha sido enviado con éxito. Nos pondremos en contacto contigo muy pronto.`);
            contactForm.reset();
        });


document.querySelectorAll('.whatsapp[data-url]').forEach((whatsapp) => {
  whatsapp.addEventListener('click', () => {
    const url = whatsapp.dataset.url;
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  });
});