import { test, expect } from '@playwright/test';
async function ready(page, path='/') {
  await page.goto(path);
  await expect(page.locator('.bonus-card')).toHaveCount(4);
  await page.evaluate(async()=>{document.querySelectorAll('img').forEach(i=>i.loading='eager');await Promise.all([...document.images].map(i=>i.decode()));await document.fonts.ready;});
}
for (const width of [320,375,390,430,1440]) {
  test(`publicação: integridade e imagens a ${width}px`,async({page})=>{
    const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
    await page.setViewportSize({width,height:900});await ready(page);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
    await expect(page.locator('html')).toHaveAttribute('lang','pt-PT');
    await expect(page.locator('.recipe-card')).toHaveCount(12);await expect(page.locator('.category-card')).toHaveCount(10);
    expect(await page.locator('.category-count').allTextContents()).toEqual(['5 receitas','45 receitas','30 receitas','63 receitas','24 receitas','42 receitas','35 receitas','60 receitas','25 receitas','36 receitas']);
    await expect(page.locator('#offer-price')).toContainText('14,90');
    await expect(page.locator('#offer')).toContainText('30 dias de garantia');
    await expect(page.locator('#offer')).toContainText('MB Way, Multibanco ou cartão');
    await expect(page.locator('#super-cta a')).toHaveAttribute('href','https://pay.hotmart.com/U107959130T?checkoutMode=10');
    expect(await page.locator('.bonus-delivery').allTextContents()).toEqual(['✉ Hoje, após a compra','✉ Hoje, após a compra','✉ No 7.º dia após a compra','✉ No 7.º dia após a compra']);
    await expect(page.locator('#customer-reviews')).toBeHidden();await expect(page.locator('.review-card')).toHaveCount(0);
    await expect(page.locator('#testimonials')).toContainText('Não são depoimentos de clientes');
    expect(await page.locator('img').evaluateAll(images=>images.every(i=>i.complete&&i.naturalWidth>0&&i.width>0))).toBeTruthy();
    expect(errors).toEqual([]);
  });
}
test('carrossel: botões, indicadores e teclado',async({page})=>{
  await page.setViewportSize({width:1440,height:1000});await ready(page);
  const track=page.locator('.carousel-track');await track.scrollIntoViewIfNeeded();
  await expect(page.locator('.carousel-prev')).toBeDisabled();await page.locator('.carousel-next').click();
  await expect.poll(()=>track.evaluate(e=>e.scrollLeft)).toBeGreaterThan(100);
  await track.focus();await page.keyboard.press('End');await expect(page.locator('.carousel-next')).toBeDisabled();
  await page.keyboard.press('Home');await expect(page.locator('.carousel-prev')).toBeDisabled();
  await page.keyboard.press('ArrowRight');await expect.poll(()=>track.evaluate(e=>e.scrollLeft)).toBeGreaterThan(100);
  await page.locator('.carousel-dot').first().click();await expect(page.locator('.carousel-dot').first()).toHaveAttribute('aria-current','true');
});
test('carrossel: gesto de swipe real no telemóvel',async({browser})=>{
  const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  const page=await context.newPage();await ready(page,'http://127.0.0.1:4175/');
  const track=page.locator('.carousel-track');await track.scrollIntoViewIfNeeded();
  const box=await track.boundingBox(),y=Math.max(100,Math.min(600,box.y+180));
  const client=await context.newCDPSession(page);
  await client.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:330,y}]});
  for(let x=310;x>=70;x-=20){await client.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x,y}]});await page.waitForTimeout(16);}
  await client.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  await expect.poll(()=>track.evaluate(e=>e.scrollLeft)).toBeGreaterThan(100);await context.close();
});
test('FAQ acessível com rato e teclado; ligações de navegação',async({page})=>{
  await ready(page);
  const buttons=page.locator('#faq button');await buttons.nth(11).click();
  await expect(buttons.nth(11)).toHaveAttribute('aria-expanded','true');await expect(buttons.first()).toHaveAttribute('aria-expanded','false');
  await expect(page.locator('#faq-answer-11')).toContainText('7.º dia');
  await page.keyboard.press('Enter');await expect(page.locator('#faq-answer-11')).toBeHidden();
  await page.keyboard.press('Space');await expect(page.locator('#faq-answer-11')).toBeVisible();
  await page.locator('a[href="#offer"]').first().click();await expect(page).toHaveURL(/#offer$/);
  for(const href of ['termos.html','privacidade.html']){const response=await page.request.get(href);expect(response.ok()).toBeTruthy()}
});
test('pré-visualização: seis comentários, retratos e histograma coerente',async({page})=>{
  await ready(page,'/preview.html');
  await expect(page.locator('.preview-notice')).toContainText('DADOS FICTÍCIOS');await expect(page.locator('.review-card')).toHaveCount(6);
  await expect(page.locator('.demo-portrait')).toHaveCount(6);await expect(page.locator('.demo-review-label')).toHaveCount(6);
  await expect(page.locator('.verified')).toHaveCount(0);await expect(page.locator('.rating-total strong')).toHaveText('4,9');
  const counts=await page.locator('meter').evaluateAll(ms=>ms.map(m=>m.value));expect(counts.reduce((a,b)=>a+b,0)).toBe(5787);
  for(const stars of await page.locator('.review-card>.stars').all())await expect(stars).toHaveAttribute('aria-label','5 de 5 estrelas');
  await expect(page.locator('#testimonials-title')).toHaveText('VÊ O QUE DIZEM SOBRE AS NOSSAS RECEITAS');
});
test('movimento reduzido desativa animações e autoplay começa parado',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});await ready(page);
  expect(await page.locator('.animate-pulse-cta').first().evaluate(e=>getComputedStyle(e).animationName)).toBe('none');
  for(const button of await page.locator('.gallery-play').all())await expect(button).toHaveAttribute('aria-pressed','false');
  await page.locator('#cdots .gallery-play').click();await expect(page.locator('#cdots .gallery-play')).toHaveAttribute('aria-pressed','true');
  await page.locator('#cdots .gallery-play').click();await expect(page.locator('#cdots .gallery-play')).toHaveAttribute('aria-pressed','false');
});
test('pré-visualização: mobile completo sem overflow',async({page})=>{
  await ready(page,'/preview.html');
  for(const width of [320,375,390,430]){
    await page.setViewportSize({width,height:844});
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
    await expect(page.locator('.review-card')).toHaveCount(6);
    const rows=await page.locator('.rating-row').count();expect(rows).toBe(5);
  }
  await page.locator('.carousel-next').click();await expect.poll(()=>page.locator('.carousel-track').evaluate(e=>e.scrollLeft)).toBeGreaterThan(100);
});
test('componentes aceitam valores documentados e selos apenas confirmados',async({page})=>{
  await ready(page);
  const output=await page.evaluate(async()=>{
    const {OfferPriceDisplay,BonusCard,BonusValueSummary,CustomerReviews}=await import('/js/components.js');
    const {offer,bonuses}=await import('/js/data.js');
    const holder=document.createElement('div');document.body.append(holder);
    OfferPriceDisplay(holder,{...offer,referencePrice:{amount:144.53,evidence:'fixture: teste',validated:true,comparisonApproved:true}});
    const price=holder.textContent;
    const bs=bonuses.map(b=>({...b,referencePrice:{amount:10,evidence:'fixture: teste',validated:true,comparisonApproved:true}}));
    const bonus=BonusCard(bs[0],0);BonusValueSummary(holder,bs);const total=holder.textContent;
    CustomerReviews(holder,[{id:'test',name:'Teste',date:'2026-01-01',rating:5,comment:'<b>Literal</b>',validated:true,publicationApproved:true,source:'fixture',purchaseVerification:{confirmed:true,evidence:'fixture'}}]);
    const verified=holder.querySelectorAll('.verified').length,escaped=!holder.querySelector('b');holder.remove();return{price,bonus,total,verified,escaped};
  });
  expect(output.price).toContain('144,53');expect(output.price).toContain('14,90');expect(output.bonus).toContain('INCLUÍDO GRATUITAMENTE');expect(output.total).toContain('40,00');expect(output.verified).toBe(1);expect(output.escaped).toBeTruthy();
});
