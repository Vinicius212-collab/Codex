export const euro = value => new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR' }).format(value);
export const number = value => new Intl.NumberFormat('pt-PT', { useGrouping: true }).format(value).replace(/[\s\u00a0\u202f]/g, '.');
export const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const safeImage = path => typeof path === 'string' && /^img\/[\w/.-]+\.(?:webp|png|jpe?g)$/i.test(path) && !path.includes('..') ? path : '';
const text = value => typeof value === 'string' && value.trim().length > 0;
export function validDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value ?? '')) return false;
  const date = new Date(value + 'T00:00:00Z');
  return Number.isFinite(+date) && date.toISOString().slice(0, 10) === value && +date <= Date.now();
}
export function publishedReviews(reviews, allowDemo = false) {
  const ids = new Set();
  return reviews.filter(r => {
    if ((r.demo && !allowDemo) || !text(r.id) || ids.has(r.id) || r.validated !== true || r.publicationApproved !== true || !text(r.source) || !text(r.name) || !text(r.comment) || !validDate(r.date) || !Number.isInteger(r.rating) || r.rating < 1 || r.rating > 5) return false;
    ids.add(r.id); return true;
  });
}
export function ratingStats(reviews, distribution = null, allowDemo = false) {
  let counts = {1: 0, 2: 0, 3: 0, 4: 0, 5: 0};
  if (distribution) {
    if ((distribution.demo && !allowDemo) || distribution.validated !== true || !text(distribution.source) || !validDate(distribution.asOf)) return null;
    if (!distribution.counts || Object.keys(distribution.counts).length !== 5) return null;
    for (let star = 1; star <= 5; star++) {
      const count = distribution.counts[star];
      if (!Number.isSafeInteger(count) || count < 0) return null;
      counts[star] = count;
    }
    if (Object.values(counts).reduce((sum, n) => sum + n, 0) !== distribution.total) return null;
  } else {
    for (const review of publishedReviews(reviews, allowDemo)) counts[review.rating]++;
  }
  const total = Object.values(counts).reduce((sum, count) => sum + count, 0);
  if (!Number.isSafeInteger(total) || !total) return null;
  const average = Object.entries(counts).reduce((sum, [star, count]) => sum + Number(star) * count, 0) / total;
  return { counts, total, average, source: distribution?.source ?? null };
}
export function validatedCategories(categories, total = 365) {
  return categories.length === 10 && categories.every(c => c.validated === true && text(c.source) && Number.isSafeInteger(c.count) && c.count > 0) && categories.reduce((sum, c) => sum + c.count, 0) === total;
}
export function referenceAmount(reference) {
  return reference?.validated === true && reference.comparisonApproved === true && text(reference.evidence) && Number.isFinite(reference.amount) && reference.amount > 0 ? reference.amount : null;
}
export function publishedTestimonials(items, allowDemo = false) {
  return items.filter(t => (!t.demo || allowDemo) && t.validated === true && t.publicationApproved === true && text(t.source) && text(t.name) && text(t.quote) && safeImage(t.image));
}
