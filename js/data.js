import { recipes, categories, galleryGroups } from './catalogue.js';
export { recipes, categories, galleryGroups };

export const offer = {
  price: 14.90, currency: 'EUR', recipeCount: 365, guaranteeDays: 30,
  checkoutUrl: 'https://pay.hotmart.com/U107959130T?checkoutMode=10',
  referencePrice: null, // { amount, evidence, validated: true, comparisonApproved: true }
};

// Publicar apenas com fonte verificável e autorização de publicação.
// Review: { id, name, date: 'AAAA-MM-DD', rating: 1..5, comment, image?,
// imageAlt?, validated: true, publicationApproved: true, source,
// purchaseVerification?: { confirmed: true, evidence } }
export const reviews = [];
// Testimonial: { id, name, quote, image, imageAlt, validated: true,
// publicationApproved: true, source }. Na ausência de dados, usamos demonstrações.
export const testimonials = [];
export const demonstrations = recipes.filter(r => ['bolo-iogurte', 'R100', '08-panquecas', '03-pao', 'R103', '06-cenoura'].includes(r.id));

// A classificação é calculada a partir de reviews, nunca de valores fixos.
// Uma distribuição importada completa pode substituir a agregação local:
// { counts: {1: n, 2: n, 3: n, 4: n, 5: n}, total: n, validated: true,
// source: 'URL pública da fonte', asOf: 'AAAA-MM-DD' }.
export const ratingsDistribution = null;
// Total e média confirmados pelo responsável na conversa de 10/10/2026.
// A distribuição não foi fornecida: não deduzir contagens a partir da média arredondada.
export const confirmedRatingSummary = {
  average: 4.9, total: 5787, validated: true,
  source: 'Dados confirmados pela Cozinha Leve',
};

export const bonuses = [
  { id: 'guia', name: 'Guia de Substituições e de Farinhas', pages: 13,
    image: 'img/bonus/bonus-1-guia.jpg', color: 'orange', deliveryDay: 0,
    description: 'As alternativas certas para continuares a cozinhar com confiança.',
    contents: ['Substituições do ovo, leite e manteiga', 'Alternativas às farinhas tradicionais', 'Farinhas sem glúten', 'Formas de adoçar sem açúcar adicionado'], referencePrice: null },
  { id: 'lancheira', name: 'Lancheira dos Miúdos', pages: 15,
    image: 'img/bonus/bonus-2-lancheira.jpg', color: 'green', deliveryDay: 0,
    description: 'Menos decisões de manhã. Mais variedade na lancheira.',
    contents: ['20 sugestões de lanches com receitas do livro', 'Quatro semanas planeadas', 'Lista de compras', 'Checklist de organização'], referencePrice: null },
  { id: 'ementa', name: 'Ementa de 30 Dias', pages: 7,
    image: 'img/bonus/bonus-3-ementa.jpg', color: 'blue', deliveryDay: 7,
    description: 'Um mês pensado para simplificar a hora de cozinhar.',
    contents: ['Planeamento das refeições para 30 dias', 'Organização das refeições do mês', 'Menos tempo a decidir o que cozinhar'], referencePrice: null },
  { id: 'lista', name: 'Lista de Compras Semanal', pages: 7,
    image: 'img/bonus/bonus-4-lista.jpg', color: 'olive', deliveryDay: 7,
    description: 'Do planeamento ao supermercado, com tudo mais organizado.',
    contents: ['Organização das compras por semana', 'Lista para levar ao supermercado', 'Planeamento dos ingredientes necessários'], referencePrice: null },
];

export const benefits = [
  ['🍰', '365 ideias à tua mesa', 'Doces e salgados para variar, do pequeno-almoço ao jantar.'],
  ['🌿', 'Uma mesa mais inclusiva', 'Alternativas sem glúten, sem lactose e sem açúcar adicionado.'],
  ['📖', 'Uma receita, uma página', 'Passos organizados para consultares enquanto cozinhas.'],
  ['🛒', 'Ingredientes acessíveis', 'Receitas com ingredientes de supermercado, em Portugal.'],
  ['👩‍🍳', 'Simples de preparar', 'Instruções passo a passo, mesmo para quem tem pouca prática.'],
  ['🍽️', 'Variedade para o dia a dia', 'Pão, bolos, bolachas, sobremesas e refeições para partilhar.'],
  ['✨', 'Prazer em cozinhar', 'Novas ideias para sair da rotina sem prescindir do sabor.'],
  ['📱', 'Sempre à mão', 'Consulta no telemóvel ou computador, ou imprime as tuas páginas.'],
];
export const audience = [
  'Queres preparar uma refeição para toda a família, respeitando as necessidades de cada pessoa.',
  'Procuras alternativas sem glúten e sem lactose, e queres variar o pão e os bolos.',
  'Tens dificuldade em variar os lanches dos miúdos.',
  'Queres preparar bolos e sobremesas sem açúcar adicionado.',
  'Preferes ingredientes disponíveis nos supermercados portugueses.',
  'Queres simplificar o planeamento das refeições.',
  'Tens Bimby, panificadora ou air fryer e procuras receitas que indiquem como os usar.',
  'Procuras um bolo de aniversário que possas adaptar às necessidades da tua mesa.',
];
export const delivery = [
  ['📱', 'No telemóvel', 'Consulta as receitas onde estiveres, incluindo na cozinha.'],
  ['💻', 'No computador', 'Lê e organiza as receitas com o conforto de um ecrã maior.'],
  ['🖨️', 'Para imprimir', 'Imprime as páginas que quiseres e cria o teu caderno de receitas.'],
  ['✉️', 'Entrega digital', 'Livro e primeiros dois bónus por e-mail, após a confirmação do pagamento.'],
];
export const faq = [
  ['O que inclui o livro e quantas receitas tem?', 'Inclui 365 receitas organizadas em 10 secções, com “Começa aqui: as 3 bases da casa”, e quatro bónus: Guia de Substituições e de Farinhas, Lancheira dos Miúdos, Ementa de 30 Dias e Lista de Compras Semanal. É um livro digital, não um livro em papel.'],
  ['As receitas sabem bem?', 'Cada receita foi pensada para saber a comida de verdade. As que já foram feitas na cozinha levam o selo “testada”; as outras dizem “em teste”.'],
  ['Servem para quem tem doença celíaca ou intolerância à lactose?', 'O livro apresenta receitas sem glúten e sem lactose. Confirma sempre os rótulos e as necessidades individuais. Quem tem doença celíaca deve usar ingredientes certificados sem glúten e prevenir a contaminação cruzada. Intolerância à lactose e alergia ao leite são situações diferentes; em caso de alergias ou outras restrições, fala com o médico ou nutricionista.'],
  ['As receitas controlam o açúcar no sangue?', 'Não prometemos efeitos no açúcar no sangue. São receitas sem açúcar adicionado, o que não significa ausência de açúcares naturalmente presentes. Se tens diabetes, fala com o teu médico ou nutricionista antes de mudar a alimentação.'],
  ['Servem para bebés e crianças?', 'Há sugestões para os mais pequenos. Para bebés, confirma sempre com o pediatra os ingredientes, as texturas e a adequação à idade.'],
  ['Preciso de Bimby, panificadora ou air fryer?', 'Não. Há receitas para forno e para fogão. As receitas que usam aparelhos indicam-no no título.'],
  ['Os ingredientes são difíceis de encontrar?', 'São ingredientes de supermercado. Para restrições alimentares, confirma os rótulos e as certificações adequadas. O Guia de Substituições e de Farinhas ajuda-te a encontrar alternativas.'],
  ['Preciso de saber cozinhar?', 'Não precisas de ter muita prática. Cada ficha apresenta os passos numerados, numa página.'],
  ['Posso consultar no telemóvel e no computador?', 'Sim. Podes abrir o livro digital no telemóvel ou no computador e consultá-lo enquanto cozinhas.'],
  ['Posso imprimir as receitas?', 'Sim. Podes imprimir as páginas para teu uso pessoal e organizar o teu caderno de receitas.'],
  ['Como recebo o livro?', 'Recebes o acesso por e-mail após a confirmação do pagamento na Hotmart. Confirma o endereço indicado na compra e verifica também as pastas de spam e de promoções. Se precisares de ajuda, escreve para cozinhaleve@gmail.com.'],
  ['Quando recebo os quatro bónus?', 'O Guia de Substituições e de Farinhas (13 páginas) e a Lancheira dos Miúdos (15 páginas) chegam hoje, após a compra. A Ementa de 30 Dias (7 páginas) e a Lista de Compras Semanal (7 páginas) são disponibilizadas no 7.º dia após a compra.'],
  ['Que formas de pagamento posso usar?', 'MB Way, Multibanco ou cartão, através do checkout da Hotmart. O acesso ao livro é enviado após a confirmação do pagamento.'],
  ['Quanto tempo tenho acesso?', 'O livro é teu para sempre. Guarda o ficheiro para o consultares quando quiseres. O Guia e a Lancheira chegam após a compra; a Ementa e a Lista de Compras chegam no 7.º dia.'],
  ['Como funciona a garantia e o reembolso?', 'Tens 30 dias de garantia. Se não ficares satisfeito, escreve para cozinhaleve@gmail.com dentro desse prazo para pedir o reembolso integral.'],
];
