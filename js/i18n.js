'use strict';
const translatable = document.querySelectorAll('[data-pl]');
translatable.forEach(el => (el.dataset.en = el.textContent));

const langButton = document.getElementById('lang');

function setLanguage(lang) {
  translatable.forEach(el => (el.textContent = el.dataset[lang]));
  document.documentElement.lang = lang;
  document.title = lang === 'pl' ? 'Daniel | Inżynier elektronik' : 'Daniel | Electronics Engineer';
  document.getElementById('cv').href = `cv-${lang}.pdf`;   // CV según el idioma
  langButton.textContent = lang === 'pl' ? 'English' : 'Polski';
  try { localStorage.setItem('lang', lang); } catch (e) {} // recordar la elección
}

langButton.addEventListener('click', () =>
  setLanguage(document.documentElement.lang === 'en' ? 'pl' : 'en'));

let saved;
try { saved = localStorage.getItem('lang'); } catch (e) {}
setLanguage(saved || (navigator.language.startsWith('pl') ? 'pl' : 'en'));

