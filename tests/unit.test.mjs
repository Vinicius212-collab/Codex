import test from 'node:test';
import assert from 'node:assert/strict';
import { publishedReviews, publishedTestimonials, ratingStats, referenceAmount, validatedCategories, euro, escapeHTML, safeImage } from '../js/validation.js';
import { categories, bonuses, offer, reviews, testimonials } from '../js/data.js';
import { demoReviews, demoDistribution } from '../preview/data.js';
const valid = { id:'record', name:'Nome de teste', date:'2026-01-01', rating:5, comment:'Comentário de teste', validated:true, publicationApproved:true, source:'fixture-test' };
test('oferta, checkout, garantia e quatro entregas preservados', () => {
  assert.equal(offer.price,14.90); assert.equal(offer.guaranteeDays,30);
  assert.equal(offer.checkoutUrl,'https://pay.hotmart.com/U107959130T?checkoutMode=10');
  assert.equal(bonuses.length,4); assert.deepEqual(bonuses.map(b=>b.deliveryDay),[0,0,7,7]);
  assert.deepEqual(bonuses.map(b=>b.pages),[13,15,7,7]);
  assert.match(euro(offer.price),/^14,90\s€$/);
});
test('10 categorias confirmadas totalizam 365',()=>{assert.ok(validatedCategories(categories));assert.equal(categories.reduce((sum,c)=>sum+c.count,0),365)});
test('quantidades incoerentes ou sem fonte não são publicadas',()=>{assert.equal(validatedCategories(categories.map((c,i)=>i===0?{...c,count:6}:c)),false);assert.equal(validatedCategories(categories.map(c=>({...c,source:null}))),false)});
test('avaliações requerem classificação, data, fonte e autorização',()=>{
  assert.equal(publishedReviews([valid]).length,1);
  for(const change of [{validated:false},{publicationApproved:false},{source:''},{rating:6},{rating:4.5},{date:'2026-02-30'},{date:'2099-01-01'},{comment:''}])assert.equal(publishedReviews([{...valid,...change}]).length,0);
  assert.equal(publishedReviews([valid,valid]).length,1);
});
test('média e distribuição calculadas a partir dos registos',()=>{
  const result=ratingStats([valid,{...valid,id:'two',rating:3}]);
  assert.equal(result.average,4);assert.equal(result.total,2);assert.deepEqual(result.counts,{1:0,2:0,3:1,4:0,5:1});
});
test('dados fictícios nunca entram na agregação de publicação',()=>{
  assert.equal(publishedReviews(demoReviews).length,0);assert.equal(ratingStats(demoReviews),null);assert.equal(ratingStats([],demoDistribution),null);
  assert.equal(reviews.length,0);assert.equal(testimonials.length,0);
});
test('pré-visualização suporta 5.787 e média ponderada 4,9',()=>{
  const result=ratingStats(demoReviews,demoDistribution,true);
  assert.equal(result.total,5787);assert.equal(result.average.toFixed(1),'4.9');assert.equal(publishedReviews(demoReviews,true).length,6);
});
test('histogramas inconsistentes são rejeitados',()=>{
  for(const patch of [{total:999},{counts:{1:0,2:0,3:0,4:0,5:-1}},{validated:false},{source:''}])assert.equal(ratingStats([],{...demoDistribution,...patch},true),null);
});
test('preço riscado exige evidência e validação comercial explícita',()=>{
  assert.equal(referenceAmount({amount:144.53}),null);assert.equal(referenceAmount({amount:144.53,validated:true,evidence:'document'}),null);
  assert.equal(referenceAmount({amount:144.53,validated:true,evidence:'document',comparisonApproved:true}),144.53);
  for(const b of bonuses)assert.equal(referenceAmount(b.referencePrice),null);
});
test('dados de conteúdo escapados e caminhos de imagens restritos',()=>{
  assert.equal(escapeHTML('<script>"&'), '&lt;script&gt;&quot;&amp;');assert.equal(safeImage('javascript:alert(1)'), '');assert.equal(safeImage('img/../../secret.png'),'');assert.equal(safeImage('img/R100.jpg'),'img/R100.jpg');
});
test('depoimentos incompletos e fictícios ficam ocultos na publicação',()=>{
  assert.deepEqual(publishedTestimonials([{name:'Teste',quote:'Teste',image:'img/R100.jpg'}]),[]);
  assert.deepEqual(publishedTestimonials([{...valid,quote:'Teste',image:'img/R100.jpg',demo:true}]),[]);
});
