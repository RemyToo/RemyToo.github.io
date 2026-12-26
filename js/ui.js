'use strict';
{
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target); // solo se anima una vez
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('main section').forEach(s => { s.classList.add('reveal'); observer.observe(s); });
}

/* Año del footer */
document.getElementById('year').textContent = new Date().getFullYear();

/* Ocultar la foto si no existe foto.jpg */
const photo = document.querySelector('.photo');
const hidePhoto = () => photo.remove();
if (photo) {
  if (photo.complete && !photo.naturalWidth) hidePhoto();
  else photo.addEventListener('error', hidePhoto);
}

/* Filtro de proyectos por categoría */
const filters = document.querySelectorAll('[data-filter]');
filters.forEach(button => button.addEventListener('click', () => {
  const { filter } = button.dataset;
  filters.forEach(b => b.setAttribute('aria-pressed', b === button));
  document.querySelectorAll('[data-category]').forEach(card => {
    card.hidden = filter !== 'all' && card.dataset.category !== filter;
  });
}));

/* Copiar el correo al portapapeles */
document.getElementById('copy').addEventListener('click', async () => {
  const email = document.getElementById('email').getAttribute('href').replace('mailto:', '');
  const status = document.getElementById('status');
  try {
    await navigator.clipboard.writeText(email);
    status.textContent = ' ✓ ' + email;
  } catch (e) {
    status.textContent = ' ' + email; // si falla, se muestra para copiarlo a mano
  }
});
}
