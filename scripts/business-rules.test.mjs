import test from 'node:test';
import assert from 'node:assert/strict';
import {
  articleLabel,
  faqItems,
  MAX_QUANTITY,
  products,
  publicUnitPrice,
  supportTopics,
  unitPrice,
} from '../src/data.ts';

// Прайс-лист ToffiPacks (прайс_ТОФіПАК.xlsx): номер → [артикул, розміри, ціна за 1 шт.].
const PRICE_LIST = {
  301: ['294', [165, 100, 30], 7.4],
  302: ['233', [130, 130, 50], 9.2],
  303: ['053', [190, 150, 100], 19.25],
  304: ['163', [230, 150, 35], 12.68],
  305: ['114', [160, 85, 110], 8.8],
  306: ['269', [145, 145, 40], 8.8],
  307: ['277', [280, 180, 100], 20.48],
  308: ['066', [250, 180, 40], 14.35],
  309: ['136', [210, 150, 50], 14.35],
  310: ['067', [260, 260, 50], 17.2],
  311: ['253', [370, 170, 100], 19.25],
  101: [undefined, [178, 115, 48], 6.8],
};

test('каталог відповідає прайс-листу: ціни, артикули й розміри', () => {
  assert.equal(products.length, Object.keys(PRICE_LIST).length);
  assert.equal(MAX_QUANTITY, 50_000);
  for (const product of products) {
    const entry = PRICE_LIST[product.number];
    assert.ok(entry, `коробка №${product.number} відсутня в прайсі`);
    const [article, dimensions, price] = entry;
    assert.equal(product.article, article, `артикул №${product.number}`);
    assert.deepEqual([product.dimensions.length, product.dimensions.width, product.dimensions.height], dimensions);
    assert.equal(product.basePrice, price, `ціна №${product.number}`);
    assert.equal(publicUnitPrice(product), price);
  }
});

test('одна ціна для будь-якої кількості, персональна ціна має пріоритет', () => {
  const box101 = products.find((product) => product.number === '101');
  assert.ok(box101);
  assert.equal(unitPrice(box101), 6.8);
  assert.equal(unitPrice(box101, null), 6.8);
  assert.equal(unitPrice(box101, { partner: true, productPrices: { [box101.id]: 6.1 } }), 6.1);
  assert.equal(unitPrice(box101, { partner: true, productPrices: {} }), 6.8);
  assert.equal(unitPrice(box101, { partner: false, productPrices: { [box101.id]: 1 } }), 6.8);
  assert.equal(articleLabel('294'), 'Арт. 294');
  assert.equal(articleLabel(''), '');
  assert.equal(articleLabel(undefined), '');
});

test('узгоджена інформація про доставку збережена', () => {
  const delivery = faqItems.find((item) => item.question === 'Як відбувається доставка?');
  assert.ok(delivery);
  assert.match(delivery.answer, /Києву та Київській області/);
  assert.match(delivery.answer, /уточнити з менеджером/);
});

test('помічник не веде до прибраних розділів калькулятора й підбору', () => {
  for (const topic of supportTopics) {
    assert.ok(!['#fit', '#calculator'].includes(topic.actionHref), topic.id);
  }
  for (const text of [...faqItems, ...supportTopics].map((item) => item.answer)) {
    assert.doesNotMatch(text, /калькулятор|оптов|роздріб/i);
  }
});
