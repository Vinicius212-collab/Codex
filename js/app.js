import * as data from './data.js';
import { escapeHTML as e } from './validation.js';
import { TestimonialsCarousel, RatingsSummary, CustomerReviews, RecipeCategoryGrid, RecipePreviewCard, BonusCard, BonusValueSummary, OfferPriceDisplay, DeliveryInfo, FAQAccordion } from './components.js';
const $ = id => document.getElementById(id);
$('beneficios').innerHTML = data.benefits.map(([icon, title, description]) => `<article class="benefit-card"><span class="benefit-icon" aria-hidden="true">${icon}</span><div><h3>${e(title)}</h3><p>${e(description)}</p></div></article>`).join('');
$('prepara').innerHTML = data.recipes.map(RecipePreviewCard).join('');
$('paraTi').innerHTML = data.audience.map(text => `<div class="audience-card"><span aria-hidden="true">✓</span><p>${e(text)}</p></div>`).join('');
$('bonus').innerHTML = data.bonuses.map(BonusCard).join('');
TestimonialsCarousel($('testimonials'), data.testimonials, data.demonstrations);
RatingsSummary($('ratings-summary'), data.reviews, data.ratingsDistribution, data.confirmedRatingSummary);
CustomerReviews($('customer-reviews'), data.reviews);
RecipeCategoryGrid($('secoes'), data.categories, data.offer.recipeCount);
BonusValueSummary($('bonus-summary'), data.bonuses);
OfferPriceDisplay($('offer-price'), data.offer);
DeliveryInfo($('receber'), data.delivery);
FAQAccordion($('faq'), data.faq);

// Retém as duas galerias originais, com navegação manual e pausa acessível.
// O movimento automático é opcional e começa desligado para evitar distrações.
function gallery(root, dots, setActive, labels) {
  let current = 0, timer = null;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  function show(index) {
    current = index;
    setActive(index);
    dots.querySelectorAll('.gallery-dot').forEach((button, i) => button.setAttribute('aria-current', String(i === index)));
  }
  dots.classList.add('gallery-controls');
  dots.innerHTML = labels.map((label, i) => `<button type="button" class="gallery-dot" aria-label="${e(label)}" aria-current="false"><span></span></button>`).join('') + '<button type="button" class="gallery-play" aria-label="Reproduzir apresentação automática" aria-pressed="false">Reproduzir</button>';
  const play = dots.querySelector('.gallery-play');
  function stop() { clearInterval(timer); timer = null; play.textContent = 'Reproduzir'; play.setAttribute('aria-pressed', 'false'); play.setAttribute('aria-label', 'Reproduzir apresentação automática'); }
  dots.querySelectorAll('.gallery-dot').forEach((button, i) => button.addEventListener('click', () => { stop(); show(i); }));
  play.addEventListener('click', () => {
    if (timer) { stop(); return; }
    timer = setInterval(() => show((current + 1) % labels.length), 4000);
    play.textContent = 'Pausar'; play.setAttribute('aria-pressed', 'true'); play.setAttribute('aria-label', 'Pausar apresentação automática');
  });
  root.addEventListener('focusin', stop);
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
  motion.addEventListener('change', stop);
  show(0);
}
const slides = [...$('slides').children];
gallery($('slides'), $('dots'), index => slides.forEach((slide, i) => {
  slide.classList.toggle('opacity-100', i === index); slide.classList.toggle('opacity-0', i !== index);
  slide.setAttribute('aria-hidden', String(i !== index));
}), slides.map((_, i) => `Ver página ${i + 1} do livro`));
$('cs').innerHTML = data.galleryGroups.map((group, i) => `<div class="sl${i === 0 ? ' on' : ''}">${group.map(([id, name]) => `<figure><img src="img/carro/${id}.jpg" alt="${e(name)}, demonstração do livro" width="900" height="672" loading="lazy" decoding="async"><figcaption>${e(name)}</figcaption></figure>`).join('')}</div>`).join('');
gallery($('cs'), $('cdots'), index => [...$('cs').children].forEach((slide, i) => slide.classList.toggle('on', i === index)), data.galleryGroups.map((_, i) => `Ver conjunto de receitas ${i + 1}`));
document.querySelectorAll('[data-ck] li').forEach(li => { li.classList.add('offer-check'); });
