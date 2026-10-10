# Implementação — 10/10/2026

## Secções

Carrossel visual inserido entre as fichas de amostra e «Espreita as partes do livro»; classificação global e avaliações inseridas entre a procura em Portugal e a garantia. Melhorados os benefícios, os 12 cartões de receitas existentes, a grelha das 10 categorias, «Para ti», os quatro bónus, a oferta, os quatro blocos de entrega e 15 perguntas frequentes. Nenhuma secção original foi eliminada.

## Ficheiros

Do ZIP original, apenas `index.html` e `.gitignore` foram alterados. `styles.css`, todas as imagens originais, páginas de agradecimento e páginas legais permanecem byte a byte iguais. Foram acrescentados `enhancements.css`, `fonts.css`, `fonts/`, `js/`, `preview/`, `scripts/`, `tests/`, `package.json`, `package-lock.json`, `playwright.config.js`, `vercel.json` e esta documentação. Como o repositório Git estava vazio, os ficheiros importados aparecem como novos no Git.

## Verificação

Build estático, testes de integridade e testes Playwright. Larguras verificadas: 320, 375, 390, 430 e 1440 px. Verificação de console, imagens, overflow, checkout, preço, garantia, bónus, prazos, carrossel, swipe real via eventos tácteis Chromium, FAQ por rato/teclado e movimento reduzido. A pré-visualização também foi verificada em mobile. Resultado final: build aprovado, 11/11 testes de dados e 12/12 testes Playwright aprovados; zero testes ignorados. Screenshots de publicação e de demonstração acompanham a entrega.

As duas URLs foram abertas e inspecionadas em Chromium/Playwright, usando o transporte HTTPS validado do ambiente (curl) para carregar os recursos, devido à falta da CA do proxy no perfil Chromium. A verificação TLS permaneceu ativa. A inspeção não copiou imagens, avaliações, comentários ou nomes da concorrência para a página.

## Informação ainda necessária

- Comentários, nomes autorizados, datas, fotografias e fontes reais para substituir os seis exemplos fictícios.
- Contagens reais de avaliações de 1 a 5 estrelas e a respetiva fonte/exportação.
- Confirmação efetiva de compra antes de usar o selo em cada avaliação.
- Documentação de preços individuais e anteriores caso se queira ativar valores riscados ou descontos.

O índice integral do livro não veio no ZIP; as categorias publicadas reutilizam os dados originais confirmados pelo responsável na conversa. O retrato em `preview/portraits.png` é gerado e não representa clientes reais.

## Publicação

O build de produção está em `dist/`. A pré-visualização com todos os exemplos é acessível por `/preview.html` ao executar `npm run dev`; não é incluída no build. Na entrega inicial não foi feito deploy para Vercel nem push para GitHub. A disponibilização posterior no GitHub foi solicitada pelo responsável para descarregar o projeto.
