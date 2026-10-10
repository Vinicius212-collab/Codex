import { escapeHTML as e, safeImage, euro, number, publishedReviews, publishedTestimonials, ratingStats, validatedCategories, referenceAmount } from './validation.js';
const carouselCleanup = new WeakMap();
const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const scrollBehavior = () => reducedMotion() ? 'instant' : 'smooth';
const stars = rating => `<span class="stars" role="img" aria-label="${rating} de 5 estrelas"><span aria-hidden="true">${'★'.repeat(rating)}${'☆'.repeat(5 - rating)}</span></span>`;
const picture = (path, alt, className = '', width = 900, height = 672) => `<img src="${e(safeImage(path))}" alt="${e(alt)}" class="${className}" width="${width}" height="${height}" loading="lazy" decoding="async">`;

export function TestimonialsCarousel(root, testimonials, demonstrations, { demo = false } = {}) {
  carouselCleanup.get(root)?.();
  const approved = publishedTestimonials(testimonials, demo);
  const isReview = approved.length > 0;
  const items = isReview ? approved : demonstrations;
  if (!items.length) { root.hidden = true; return; }
  root.innerHTML = `<div class="section-heading"><span class="eyebrow">${isReview ? 'À mesa, em boa companhia' : 'Do livro para a tua mesa'}</span>
    <h2 id="testimonials-title">${isReview ? 'VÊ O QUE DIZEM SOBRE AS NOSSAS RECEITAS' : 'UMA MESA ONDE TODOS TÊM LUGAR'}</h2>
    <p>Descobre como estas receitas podem fazer parte de uma mesa onde todos têm lugar.</p>
    ${demo ? '<p class="demo-note">Depoimentos fictícios e imagens de demonstração, apenas para pré-visualização.</p>' : isReview ? '' : '<p class="demo-note">Imagens de demonstração do livro. Não são depoimentos de clientes.</p>'}</div>
    <div class="carousel" role="region" aria-roledescription="carrossel" aria-label="${isReview ? 'Depoimentos de clientes' : 'Demonstrações de receitas'}">
      <div class="carousel-track" id="testimonial-track" tabindex="0" aria-label="Usa as setas do teclado ou desliza para explorar as imagens">
      ${items.map((item, i) => `<figure class="visual-card" role="group" aria-roledescription="diapositivo" aria-label="${i + 1} de ${items.length}">
        <div class="visual-image">${picture(item.image, item.imageAlt || item.name)}<span class="image-label">${demo ? 'Exemplo fictício' : isReview ? 'Partilhado por um cliente' : 'Demonstração'}</span></div>
        <figcaption>${isReview ? `<blockquote>“${e(item.quote)}”</blockquote><p>${e(item.name)}</p>` : `<span class="recipe-number">À mesa com a Cozinha Leve</span><h3>${e(item.name)}</h3>`}</figcaption>
      </figure>`).join('')}</div>
      <div class="carousel-controls"><button type="button" class="round-button carousel-prev" aria-label="Imagens anteriores" aria-controls="testimonial-track">←</button><div class="carousel-dots" aria-label="Posições do carrossel"></div><button type="button" class="round-button carousel-next" aria-label="Imagens seguintes" aria-controls="testimonial-track">→</button></div>
      <p class="carousel-status sr-only" aria-live="polite" aria-atomic="true"></p>
    </div><p class="swipe-hint">Desliza para veres mais <span aria-hidden="true">→</span></p>`;
  const track = root.querySelector('.carousel-track');
  const prev = root.querySelector('.carousel-prev'), next = root.querySelector('.carousel-next');
  const dots = root.querySelector('.carousel-dots');
  let positions = [], active = 0, frame;
  function update() {
    active = positions.reduce((best, pos, i) => Math.abs(pos - track.scrollLeft) < Math.abs(positions[best] - track.scrollLeft) ? i : best, 0);
    prev.disabled = track.scrollLeft <= 3;
    next.disabled = track.scrollLeft >= track.scrollWidth - track.clientWidth - 2;
    [...dots.children].forEach((dot, i) => dot.setAttribute('aria-current', String(i === active)));
    root.querySelector('.carousel-status').textContent = `Posição ${active + 1} de ${positions.length}`;
  }
  function go(i) { track.scrollTo({ left: positions[Math.max(0, Math.min(i, positions.length - 1))], behavior: scrollBehavior() }); }
  function resize() {
    const max = track.scrollWidth - track.clientWidth;
    const offset = track.children[0].offsetLeft;
    positions = [...new Set([...track.children].map(card => Math.min(max, card.offsetLeft - offset)))];
    dots.innerHTML = positions.map((_, i) => `<button type="button" class="carousel-dot" aria-label="Ir para a posição ${i + 1}" aria-controls="testimonial-track" aria-current="false"><span></span></button>`).join('');
    [...dots.children].forEach((dot, i) => dot.addEventListener('click', () => go(i)));
    update();
  }
  prev.addEventListener('click', () => go(active - 1)); next.addEventListener('click', () => go(active + 1));
  track.addEventListener('keydown', event => {
    const target = {ArrowLeft: active - 1, ArrowRight: active + 1, Home: 0, End: positions.length - 1}[event.key];
    if (target !== undefined) { event.preventDefault(); go(target); }
  });
  track.addEventListener('scroll', () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(update); }, { passive: true });
  const observer = new ResizeObserver(resize);
  observer.observe(track);
  carouselCleanup.set(root, () => { observer.disconnect(); cancelAnimationFrame(frame); });
  resize();
}

export function RatingsSummary(root, reviews, distribution, confirmedSummary = null, { demo = false } = {}) {
  const calculated = ratingStats(reviews, distribution, demo);
  const ownerConfirmed = confirmedSummary?.validated === true && confirmedSummary.source && Number.isSafeInteger(confirmedSummary.total) && confirmedSummary.total > 0 && Number.isFinite(confirmedSummary.average) && confirmedSummary.average >= 1 && confirmedSummary.average <= 5;
  const stats = calculated || (ownerConfirmed ? confirmedSummary : null);
  root.hidden = !stats;
  if (!stats) { root.replaceChildren(); return; }
  const mean = stats.average.toLocaleString('pt-PT', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  root.innerHTML = `<div class="community-inner"><div class="section-heading"><span class="eyebrow">Experiências à mesa</span><h2 id="ratings-title">A COZINHA LEVE, NA TUA OPINIÃO</h2></div>
    <div class="rating-panel"><div class="rating-total"><p><strong>${mean}</strong><span> / 5</span></p><span class="stars average-stars" role="img" aria-label="${mean} de 5 estrelas"><span aria-hidden="true">★★★★★</span><span aria-hidden="true" style="width:${stats.average / 5 * 100}%">★★★★★</span></span><p>${number(stats.total)} ${stats.total === 1 ? 'avaliação' : 'avaliações'}</p></div>
    <div class="rating-bars">${[5, 4, 3, 2, 1].map(star => `<div class="rating-row"><span>${star} <span class="stars" aria-hidden="true">★</span><span class="sr-only"> estrelas</span></span>${calculated ? `<meter min="0" max="${stats.total}" value="${stats.counts[star]}" aria-label="${star} estrelas: ${stats.counts[star]} avaliações"></meter><span>${number(stats.counts[star])}</span>` : '<span class="rating-unavailable" aria-label="Distribuição não disponibilizada"></span><span aria-label="Não disponível">—</span>'}</div>`).join('')}</div></div>
    ${!calculated ? '<p class="source-note">Distribuição por estrela não disponibilizada.</p>' : ''}${stats.source ? `<p class="source-note">Fonte: ${e(stats.source)}</p>` : '<p class="source-note">Classificação calculada a partir das avaliações publicadas nesta página.</p>'}</div>`;
}

export function CustomerReviews(root, reviews, { demo = false } = {}) {
  const approved = publishedReviews(reviews, demo);
  root.hidden = !approved.length;
  if (!approved.length) { root.replaceChildren(); return; }
  root.innerHTML = `<div class="community-inner"><div class="section-heading"><span class="eyebrow">Histórias de quem cozinha</span><h2 id="reviews-title">A OPINIÃO DE QUEM JÁ EXPERIMENTOU</h2><p>Receitas que ajudam a simplificar o dia a dia à mesa.</p></div><div class="reviews-grid">
    ${approved.map(r => `<article class="review-card">${stars(r.rating)}${demo ? '<div><span class="demo-review-label">Exemplo fictício · retrato gerado</span></div>' : ''}<p class="review-comment">${e(r.comment)}</p>
      ${safeImage(r.image) ? picture(r.image, r.imageAlt || `Receita partilhada por ${r.name}`, 'review-photo') : ''}
      <div class="review-author"><span class="avatar" aria-hidden="true">${e(r.name.split(/\s+/).map(n => n[0]).slice(0, 2).join(''))}</span><div><h3>${e(r.name)}</h3><time datetime="${e(r.date)}">${new Intl.DateTimeFormat('pt-PT', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(r.date + 'T00:00:00Z'))}</time></div></div>
      ${r.purchaseVerification?.confirmed === true && typeof r.purchaseVerification.evidence === 'string' && r.purchaseVerification.evidence.trim() ? '<p class="verified">✓ Compra verificada</p>' : ''}</article>`).join('')}</div></div>`;
}

export function RecipeCategoryGrid(root, categories, total) {
  const showCounts = validatedCategories(categories, total);
  root.innerHTML = categories.map((c, i) => `<article class="category-card"><span class="category-icon" aria-hidden="true">${e(c.icon)}</span><div><span class="category-number">SECÇÃO ${String(i + 1).padStart(2, '0')}</span><h3>${e(c.name)}</h3>${showCounts ? `<p class="category-count">${c.count} receitas</p>` : ''}</div></article>`).join('');
}
export function RecipePreviewCard(recipe) {
  return `<article class="recipe-card">${picture(recipe.image, `${recipe.name} — imagem de demonstração do livro`)}<div><span class="recipe-number">Do livro Cozinha Leve</span><h3>${e(recipe.name)}</h3><p>${e(recipe.description)}</p>${recipe.dietaryLabels.map(label => `<span class="dietary-label">${e(label)}</span>`).join('')}</div></article>`;
}
export function BonusCard(bonus, index) {
  const reference = referenceAmount(bonus.referencePrice);
  return `<article class="bonus-card bonus-${e(bonus.color)}" data-bonus="${e(bonus.id)}"><div class="bonus-art">${picture(bonus.image, `Capa do bónus ${index + 1}: ${bonus.name}`, '', 720, 960)}</div><div class="bonus-body"><div class="bonus-meta"><span>BÓNUS ${String(index + 1).padStart(2, '0')}</span><span>${bonus.pages} páginas</span></div><h3>${e(bonus.name)}</h3><p class="bonus-description">${e(bonus.description)}</p><ul>${bonus.contents.map(c => `<li>${e(c)}</li>`).join('')}</ul><div class="bonus-included">${reference ? `<span class="reference-price">Valor individual: <s>${e(euro(reference))}</s></span><strong>INCLUÍDO GRATUITAMENTE</strong>` : '<span>OFERTA ESPECIAL</span><strong>INCLUÍDO SEM CUSTO ADICIONAL</strong>'}</div><p class="bonus-delivery"><span aria-hidden="true">✉</span> ${bonus.deliveryDay === 0 ? 'Hoje, após a compra' : 'No 7.º dia após a compra'}</p></div></article>`;
}
export function BonusValueSummary(root, bonuses) {
  const amounts = bonuses.map(b => referenceAmount(b.referencePrice));
  root.innerHTML = `<div class="bonus-value-summary"><span aria-hidden="true">🎁</span><p><strong>${bonuses.length} bónus. Mais ideias, menos decisões.</strong><span>${amounts.every(v => v !== null) ? `${e(euro(amounts.reduce((a, b) => a + b, 0)))} em bónus incluídos gratuitamente.` : 'Todos incluídos no valor do livro, sem custo adicional.'}</span></p></div>`;
}
export function OfferPriceDisplay(root, offer) {
  const ref = referenceAmount(offer.referencePrice);
  const hasDiscount = ref !== null && ref > offer.price;
  root.innerHTML = `<p class="offer-label">OFERTA ESPECIAL</p>${hasDiscount ? `<p class="offer-reference">De <s>${e(euro(ref))}</s> por <span class="discount">−${Math.round((1 - offer.price / ref) * 100)}%</span></p>` : ''}<p class="offer-amount">${e(euro(offer.price))}</p><p class="offer-per-recipe">Cerca de 4 cêntimos por receita.</p><p class="offer-package">Livro digital + 4 bónus incluídos.</p>`;
}
export function DeliveryInfo(root, items) {
  root.innerHTML = items.map(([icon, title, description], i) => `<article class="delivery-card"><span class="delivery-step">0${i + 1}</span><span class="delivery-icon" aria-hidden="true">${icon}</span><h3>${e(title)}</h3><p>${e(description)}</p></article>`).join('');
}
export function FAQAccordion(root, items) {
  root.innerHTML = items.map(([question, answer], i) => `<div class="faq-item"><h3><button type="button" id="faq-question-${i}" aria-expanded="${i === 0}" aria-controls="faq-answer-${i}"><span>${e(question)}</span><span class="faq-icon" aria-hidden="true">+</span></button></h3><div id="faq-answer-${i}" aria-labelledby="faq-question-${i}" ${i === 0 ? '' : 'hidden'}><p>${e(answer)}</p></div></div>`).join('');
  root.querySelectorAll('button').forEach(button => button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') === 'true';
    root.querySelectorAll('button').forEach(other => {
      const expanded = other === button && !open;
      other.setAttribute('aria-expanded', String(expanded));
      document.getElementById(other.getAttribute('aria-controls')).hidden = !expanded;
    });
  }));
}
