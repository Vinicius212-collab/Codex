import '../js/app.js';
import { demoReviews, demoTestimonials, demoDistribution } from './data.js';
import { TestimonialsCarousel, CustomerReviews, RatingsSummary } from '../js/components.js';
const $ = id => document.getElementById(id);
TestimonialsCarousel($('testimonials'), demoTestimonials, [], { demo: true });
CustomerReviews($('customer-reviews'), demoReviews, { demo: true });
RatingsSummary($('ratings-summary'), demoReviews, demoDistribution, null, { demo: true });
document.querySelectorAll('.review-author .avatar').forEach((avatar, i) => {
  avatar.textContent = '';
  avatar.classList.add('demo-portrait');
  avatar.style.backgroundPosition = `${(i % 3) * 50}% ${Math.floor(i / 3) * 100}%`;
});
const notice = document.createElement('aside');
notice.className = 'preview-notice';
notice.innerHTML = '<strong>PRÉ-VISUALIZAÇÃO · DADOS FICTÍCIOS</strong><span>Nomes, retratos gerados, comentários, datas e distribuição por estrelas são exemplos. Não representam compradores reais.</span><a href="/">Ver página de publicação</a>';
document.querySelector('main').prepend(notice);
document.title = 'Pré-visualização com dados fictícios | Cozinha Leve';
