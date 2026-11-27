import { readFile, writeFile } from 'node:fs/promises';

const shop = { id: 'vindee-vintage', name: 'Vindee Vintage', address: 'Dublin, Ireland', hours: 'Online Shop — check website', mapUrl: 'https://www.google.com/maps/search/?api=1&query=Vindee+Vintage+Dublin', instagram: 'https://www.instagram.com/vindeevintage/', website: 'https://vindeevintage.com' };
const response = await fetch(`${shop.website}/products.json?limit=250`, { headers: { Accept: 'application/json', 'User-Agent': 'RummageDublinReview/1.0' } });
if (!response.ok) throw new Error(`Vindee Vintage feed returned ${response.status}`);
const { products } = await response.json();
const items = products.filter(p => p.images?.[0] && p.variants?.some(v => v.available) && !/\bfur\b/i.test(`${p.title} ${p.body_html ?? ''}`)).slice(0, 8).map((p, index) => {
  const variant = p.variants.find(v => v.available);
  return { id: `vindee-vintage-${p.id}`, shopId: shop.id, title: p.title, price: Number(variant.price), currency: 'EUR', image: p.images[0].src, url: `${shop.website}/products/${p.handle}`, vibe: ['streetwear', 'grunge', 'y2k', 'oldmoney'][index % 4] };
});
let data = { shops: [], products: [] };
try { data = JSON.parse(await readFile('data/new-shops.json', 'utf8')); } catch (error) { if (error.code !== 'ENOENT') throw error; }
data.shops = [...data.shops.filter(s => s.id !== shop.id), shop];
data.products = [...data.products.filter(p => p.shopId !== shop.id), ...items];
await writeFile('data/new-shops.json', `${JSON.stringify(data, null, 2)}\n`);
console.log(`Vindee Vintage: ${items.length} items`);
