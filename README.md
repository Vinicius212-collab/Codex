# Cozinha Leve

Landing page existente, importada do ZIP de 10/10/2026 e melhorada sem migração de stack. HTML, CSS/Tailwind pré-compilado e JavaScript ES modules. Sem dependências de produção. Poppins é servido localmente, com a licença em `fonts/OFL.txt`.

## Executar

Requer Node.js 24 (validado com 24.19.0) e npm.

```sh
npm ci
npm run dev
```

O servidor usa a porta 4173; podes definir `PORT=4174 npm run dev`. A página principal é `/`. A pré-visualização completa com seis comentários e retratos fictícios está em `/preview.html`, servida apenas pelo servidor de desenvolvimento. Não abrir os HTML através de `file://`: os módulos JavaScript precisam de HTTP.

```sh
npm run build      # Gera dist/, sem dados ou retratos fictícios
npm test           # Testes de dados e integridade comercial
npm run test:e2e   # Testes funcionais e responsivos com Playwright
npm run preview   # Serve o build de produção
```

Os testes usam `/usr/bin/chromium` quando disponível. Noutra máquina, executar `npx playwright install chromium` antes dos testes E2E. A única dependência adicionada é Playwright, apenas para desenvolvimento/testes.

A Vercel usa `npm run build` e publica `dist/`, conforme `vercel.json`. Nenhum deploy foi efetuado por esta implementação. As páginas de agradecimento e legais, o CSS original e todas as imagens originais foram preservados.

## Dados e componentes

- `js/data.js`: oferta, quatro bónus, benefícios, público, entrega, FAQ, avaliações e depoimentos reais.
- `js/catalogue.js`: 12 receitas já existentes, galeria original e 10 categorias.
- `js/validation.js`: validação de datas, fontes, preços, classificações e soma das categorias; formatação monetária pt-PT.
- `js/components.js`: `TestimonialsCarousel`, `RatingsSummary`, `CustomerReviews`, `RecipeCategoryGrid`, `RecipePreviewCard`, `BonusCard`, `BonusValueSummary`, `OfferPriceDisplay`, `DeliveryInfo`, `FAQAccordion`.
- `js/app.js`: integração com todas as secções existentes e controlo das duas galerias originais.
- `enhancements.css`: extensões responsivas da identidade original.
- `preview/`: dados sintéticos, seis retratos gerados e montagem da demonstração; excluído de `dist/`.

## Substituir os dados de demonstração

Os exemplos fictícios foram pedidos pelo responsável para ver o resultado antes de fornecer os originais. Estão identificados na pré-visualização e em cada cartão, e não são publicados pelo build. Não representam pessoas reais, compras verificadas ou experiências efetivas.

Para adicionar avaliações reais, preencher `reviews` em `js/data.js` seguindo o esquema comentado nesse ficheiro: identificador único, nome autorizado, data ISO verdadeira, nota de 1 a 5, comentário, fonte e autorização de publicação. Imagens locais de receitas são opcionais. O selo de compra só aparece com `purchaseVerification.confirmed: true` e evidência de confirmação. Não colocar dados pessoais privados ou documentos de compra no repositório público; a evidência deve ser uma referência interna não sensível.

A classificação pode ser calculada a partir das avaliações publicadas ou de uma distribuição completa importada em `ratingsDistribution`. A distribuição deve conter cinco contagens, fonte, data e total coerente. A média é sempre calculada e arredondada a uma casa decimal nesse modo.

A média 4,9 e o total 5.787 foram confirmados pelo responsável na conversa e estão em `confirmedRatingSummary`. Enquanto não houver distribuição completa, a publicação mostra o agregado informado, sem inventar comprimentos das barras. A pré-visualização usa uma distribuição explicitamente fictícia com soma 5.787 e média ponderada arredondada 4,9. Os seis comentários demonstrativos têm cinco estrelas, como solicitado; são uma amostra visual e não a base do histograma demonstrativo completo.

Para o carrossel, preencher `testimonials` com imagens autorizadas e a respetiva fonte. Sem depoimentos validados, são mostradas imagens do livro com a legenda «demonstração».

As quantidades 5, 45, 30, 63, 24, 42, 35, 60, 25 e 36 já existiam no ZIP, somam 365 e foram confirmadas pelo responsável. A fonte está registada em cada categoria. O ZIP contém capas e fichas de amostra, não o índice integral do livro.

`referencePrice` permanece `null` no livro e nos bónus. Para ativar a comparação, é necessário preencher `{ amount, evidence, validated: true, comparisonApproved: true }` após comprovar o preço e a adequação comercial. Não basta inserir um número. O total monetário dos bónus só aparece quando os quatro valores estão fundamentados. Sem isso, mantém-se «OFERTA ESPECIAL — INCLUÍDO SEM CUSTO ADICIONAL».

## Condições preservadas

- 14,90 €, sem segundo plano.
- `https://pay.hotmart.com/U107959130T?checkoutMode=10`.
- Garantia de 30 dias; MB Way, Multibanco e cartão.
- Guia (13 páginas) e Lancheira (15 páginas): hoje, após a compra.
- Ementa (7 páginas) e Lista (7 páginas): 7.º dia após a compra.
- Todas as secções originais, incluindo a faixa promocional e a comparação de preço em papel, mantidas conforme pedido expresso do responsável.

## Interação e acessibilidade

Carrossel com scroll nativo, swipe, setas, indicadores, Home/End e setas do teclado. As galerias originais mantêm todos os conteúdos e permitem reprodução/pausa. FAQ com botões, `aria-expanded`, `aria-controls` e painéis realmente ocultos. Foco visível, ligação para saltar conteúdo, textos pt-PT, imagens com dimensões, carregamento diferido e `prefers-reduced-motion` respeitado.
