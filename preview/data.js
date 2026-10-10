// EXCLUSIVAMENTE PARA PRÉ-VISUALIZAÇÃO. Pessoas, datas, comentários e histograma fictícios.
// Este diretório é excluído do build de produção.
const comments = [
  ['Maria Fernandes', '2026-10-10', 'Fiz o bolo de iogurte no domingo e desapareceu num instante. Gostei especialmente de ter os passos todos na mesma página. Assim consigo deixar o telemóvel ao lado e seguir a receita sem andar sempre à procura.', 'img/bolo-iogurte.jpg'],
  ['Ana Rodrigues', '2026-10-09', 'O que mais me ajudou foi a organização da lancheira. Deixei de estar todas as manhãs a pensar no que mandar aos miúdos. Já escolhemos juntos as sugestões da próxima semana!', 'img/05-bolachas.jpg'],
  ['Catarina Almeida', '2026-10-08', 'Cá em casa procurávamos alternativas para variar o pequeno-almoço. Começámos pelas panquecas de aveia: a receita é fácil de acompanhar e dá vontade de experimentar outras. Gosto de poder imprimir só as páginas que uso.', 'img/08-panquecas.jpg'],
  ['Isabel Costa', '2026-10-07', 'Tenho pouca prática na cozinha e estava um bocadinho receosa. Experimentei o pão de forma com calma, seguindo cada passo. Ter as quantidades e a preparação bem organizadas fez toda a diferença para mim.', 'img/03-pao.jpg'],
  ['Teresa Martins', '2026-10-06', 'O guia das farinhas é a parte a que volto mais vezes. Ajudou-me a perceber melhor as alternativas e a preparar as compras. Agora escolho duas ou três receitas antes de ir ao supermercado.', 'img/06-cenoura.jpg'],
  ['Beatriz Sousa', '2026-10-05', 'Levei a mousse de chocolate para um almoço de família e foi um sucesso à mesa. O livro tem muita variedade e gosto de poder consultar tudo no computador quando estou a planear a semana.', 'img/R103.jpg'],
];
export const demoReviews = comments.map(([name, date, comment, image], i) => ({
  id: `demo-${i + 1}`, name, date, comment, image, imageAlt: 'Imagem de demonstração da receita, não enviada por um cliente',
  rating: 5, demo: true, validated: true, publicationApproved: true,
  source: 'Exemplo fictício solicitado para pré-visualização',
}));
export const demoTestimonials = demoReviews.map(r => ({...r, quote: r.comment}));
// 5.787 avaliações e média ponderada 4,9006, arredondada para 4,9.
// Distribuição matemática de demonstração, NÃO proveniente de compradores.
export const demoDistribution = {
  counts: { 1: 7, 2: 10, 3: 40, 4: 437, 5: 5293 }, total: 5787,
  validated: true, demo: true, asOf: '2026-10-10',
  source: 'Distribuição fictícia, apenas para pré-visualização',
};
