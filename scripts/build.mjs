import { cp, mkdir, readdir, readFile, rm } from 'node:fs/promises';
import { categories, bonuses, offer } from '../js/data.js';
import { validatedCategories } from '../js/validation.js';
if (offer.price !== 14.9 || offer.guaranteeDays !== 30 || offer.checkoutUrl !== 'https://pay.hotmart.com/U107959130T?checkoutMode=10') throw new Error('Condições comerciais alteradas');
if (bonuses.length !== 4 || bonuses.map(b=>b.deliveryDay).join(',') !== '0,0,7,7') throw new Error('Bónus ou prazos alterados');
if (categories.some(c=>c.validated) && !validatedCategories(categories)) throw new Error('As categorias validadas devem somar 365');
await rm('dist', { recursive: true, force: true }); await mkdir('dist');
const files = (await readdir('.')).filter(f => /\.(html|css|ico|svg|png)$/.test(f));
for (const file of [...files,'js','img','fonts']) await cp(file,`dist/${file}`,{recursive:true});
const html=await readFile('dist/index.html','utf8');
for (const match of html.matchAll(/(?:src|href)="([^"#]+)"/g)) {
  if (/^(https?:|mailto:)/.test(match[1])) continue;
  await readFile('dist/'+match[1]);
}
console.log('Build estático concluído: dist/. Pré-visualização fictícia excluída.');
