'use strict';
{
/* ---------- 2. Sección activa y barra de progreso ---------- */
const sections = document.querySelectorAll('main section');
const menuLinks = document.querySelectorAll('#menu a');
const progress = document.querySelector('.progress');

function onScroll() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;

  // La sección activa es la última que pasó el 40 % de la pantalla
  let current = sections[0].id;
  sections.forEach(s => {
    if (s.getBoundingClientRect().top < window.innerHeight * 0.4) current = s.id;
  });
  // Al final de la página, marcar la última sección
  if (max > 0 && window.scrollY >= max - 2) current = sections[sections.length - 1].id;

  menuLinks.forEach(a =>
    {
    const on = a.getAttribute('href') === `#${current}`;
    a.classList.toggle('active', on);
    on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
  });
}

window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', onScroll);
onScroll();

}
