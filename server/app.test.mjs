import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { createApp } from './app.mjs';

let app;
let baseUrl;
let clientToken;
let adminToken;
let orderId;

before(async () => {
  app = createApp({
    databasePath: ':memory:',
    adminPhone: '+380000000001',
    adminPassword: 'admin123',
    allowedOrigins: 'https://yakostyan.github.io,http://localhost:5173',
  });
  await new Promise((resolve) => app.server.listen(0, '127.0.0.1', resolve));
  const address = app.server.address();
  baseUrl = `http://127.0.0.1:${address.port}`;
});

after(async () => {
  await app.close();
});

async function request(path, { method = 'GET', token, body, origin } = {}) {
  const response = await fetch(`${baseUrl}${path}`, {
    method,
    headers: {
      ...(body ? { 'Content-Type': 'application/json' } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(origin ? { Origin: origin } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const payload = await response.json();
  return { response, payload };
}

test('health, CORS and public catalog work', async () => {
  const health = await request('/api/health');
  assert.equal(health.response.status, 200);
  assert.equal(health.payload.ok, true);

  const catalog = await request('/api/products', { origin: 'https://yakostyan.github.io' });
  assert.equal(catalog.response.status, 200);
  assert.equal(catalog.response.headers.get('access-control-allow-origin'), 'https://yakostyan.github.io');
  assert.equal(catalog.payload.products.length, 12);
  assert.equal(catalog.payload.products.find((item) => item.id === 'box-101').basePrice, 6.8);
  assert.equal(catalog.payload.products.find((item) => item.id === 'box-301').article, '294');
});

test('server uses one price-list price for any quantity and ignores client prices', async () => {
  const small = await request('/api/quote', { method: 'POST', body: { items: [{ productId: 'box-101', quantity: 100, unitPrice: 0.01 }] } });
  assert.equal(small.response.status, 200);
  assert.equal(small.payload.items[0].unitPrice, 6.8);
  assert.equal(small.payload.items[0].priceType, 'Ціна за прайсом');
  assert.equal(small.payload.total, 680);

  const large = await request('/api/quote', { method: 'POST', body: { items: [{ productId: 'box-101', quantity: 1000, unitPrice: 999 }] } });
  assert.equal(large.payload.items[0].unitPrice, 6.8);
  assert.equal(large.payload.total, 6800);
});

test('client registration, sessions and profile are persisted securely', async () => {
  const registration = await request('/api/auth/register', {
    method: 'POST',
    body: { name: 'Тестовий клієнт', phone: '+380671112233', company: 'QA', password: 'client123' },
  });
  assert.equal(registration.response.status, 201);
  assert.equal(registration.payload.account.phone, '+380671112233');
  assert.equal('password' in registration.payload.account, false);
  clientToken = registration.payload.token;

  const stored = app.db.prepare('SELECT password_hash FROM accounts WHERE phone = ?').get('+380671112233');
  assert.notEqual(stored.password_hash, 'client123');
  assert.match(stored.password_hash, /^scrypt:/);

  const duplicate = await request('/api/auth/register', {
    method: 'POST',
    body: { name: 'Дублікат', phone: '+380671112233', password: 'client123' },
  });
  assert.equal(duplicate.response.status, 409);

  const me = await request('/api/auth/me', { token: clientToken });
  assert.equal(me.response.status, 200);
  assert.equal(me.payload.account.name, 'Тестовий клієнт');

  const updated = await request('/api/auth/me', {
    method: 'PATCH',
    token: clientToken,
    body: { name: 'Оновлений клієнт', company: 'Toffi QA' },
  });
  assert.equal(updated.payload.account.name, 'Оновлений клієнт');
});

test('order is transactional and uses server price', async () => {
  const created = await request('/api/orders', {
    method: 'POST',
    token: clientToken,
    body: {
      customerName: 'Оновлений клієнт',
      phone: '+380671112233',
      company: 'Toffi QA',
      comment: 'Доставка після дзвінка',
      items: [
        { productId: 'box-101', quantity: 100, unitPrice: 0.01 },
        { productId: 'box-301', quantity: 1000, unitPrice: 0.01 },
      ],
    },
  });
  assert.equal(created.response.status, 201);
  assert.equal(created.payload.order.items.length, 2);
  assert.equal(created.payload.order.items[0].unitPrice, 6.8);
  assert.equal(created.payload.order.items[1].unitPrice, 7.4);
  assert.equal(created.payload.order.items[1].productArticle, '294');
  assert.equal(created.payload.order.total, 8080);
  orderId = created.payload.order.id;

  const mine = await request('/api/me/orders', { token: clientToken });
  assert.equal(mine.payload.orders.length, 1);
  assert.equal(mine.payload.orders[0].id, orderId);
  assert.equal('managerNote' in mine.payload.orders[0], false);
});

test('client cannot access admin API', async () => {
  const forbidden = await request('/api/admin/orders', { token: clientToken });
  assert.equal(forbidden.response.status, 403);
});

test('admin controls clients, products and orders with audit log', async () => {
  const login = await request('/api/auth/login', {
    method: 'POST',
    body: { phone: '+380000000001', password: 'admin123' },
  });
  assert.equal(login.response.status, 200);
  assert.equal(login.payload.account.role, 'admin');
  adminToken = login.payload.token;

  const clients = await request('/api/admin/clients', { token: adminToken });
  assert.equal(clients.payload.clients.length, 1);
  const clientId = clients.payload.clients[0].id;
  const partner = await request(`/api/admin/clients/${clientId}`, {
    method: 'PATCH',
    token: adminToken,
    body: { partner: true, productPrices: { 'box-101': 6.1, 'box-301': 6.9 } },
  });
  assert.equal(partner.payload.client.partner, true);
  assert.equal(partner.payload.client.productPrices['box-101'], 6.1);

  const personalized = await request('/api/quote', {
    method: 'POST',
    token: clientToken,
    body: { items: [{ productId: 'box-101', quantity: 1 }] },
  });
  assert.equal(personalized.payload.items[0].unitPrice, 6.1);

  const fallback = await request('/api/quote', {
    method: 'POST',
    token: clientToken,
    body: { items: [{ productId: 'box-302', quantity: 1000 }] },
  });
  assert.equal(fallback.payload.items[0].unitPrice, 9.2);
  assert.equal(fallback.payload.items[0].priceType, 'Ціна за прайсом');

  const product = await request('/api/admin/products', {
    method: 'POST',
    token: adminToken,
    body: { number: 'QA900', article: 'QA-1', name: 'QA коробка', dimensions: { length: 100, width: 90, height: 40 }, basePrice: 8, active: true },
  });
  assert.equal(product.response.status, 201);
  assert.equal(product.payload.product.article, 'QA-1');
  const badArticle = await request('/api/admin/products', {
    method: 'POST',
    token: adminToken,
    body: { number: 'QA901', article: '<script>', dimensions: { length: 100, width: 90, height: 40 }, basePrice: 8 },
  });
  assert.equal(badArticle.response.status, 400);
  const productId = product.payload.product.id;
  const changed = await request(`/api/admin/products/${productId}`, {
    method: 'PATCH',
    token: adminToken,
    body: { basePrice: 9.25 },
  });
  assert.equal(changed.payload.product.basePrice, 9.25);
  const removed = await request(`/api/admin/products/${productId}`, { method: 'DELETE', token: adminToken });
  assert.equal(removed.payload.ok, true);

  const updatedOrder = await request(`/api/admin/orders/${orderId}`, {
    method: 'PATCH',
    token: adminToken,
    body: { status: 'У роботі', managerNote: 'Передзвонити клієнту' },
  });
  assert.equal(updatedOrder.payload.order.status, 'У роботі');
  assert.equal(updatedOrder.payload.order.managerNote, 'Передзвонити клієнту');
  assert.equal(updatedOrder.payload.order.statusHistory.length, 2);

  const date = updatedOrder.payload.order.createdAt.slice(0, 10);
  const filtered = await request(`/api/admin/orders?from=${date}&to=${date}&status=${encodeURIComponent('У роботі')}`, { token: adminToken });
  assert.equal(filtered.payload.orders.length, 1);

  const audit = await request('/api/admin/audit', { token: adminToken });
  assert.ok(audit.payload.events.length >= 6);
  assert.ok(audit.payload.events.some((event) => event.entityId === orderId));

  const deleted = await request(`/api/admin/orders/${orderId}`, { method: 'DELETE', token: adminToken });
  assert.equal(deleted.payload.ok, true);
  const orders = await request('/api/admin/orders', { token: adminToken });
  assert.equal(orders.payload.orders.length, 0);
});

test('logout revokes the bearer session', async () => {
  const logout = await request('/api/auth/logout', { method: 'POST', token: clientToken });
  assert.equal(logout.response.status, 200);
  const me = await request('/api/auth/me', { token: clientToken });
  assert.equal(me.response.status, 401);
});

test('password and phone changes require the current password and revoke other sessions', async () => {
  const registration = await request('/api/auth/register', {
    method: 'POST',
    body: { name: 'Безпека', phone: '+380501112233', password: 'first-pass-1' },
  });
  assert.equal(registration.response.status, 201);
  const tokenA = registration.payload.token;
  const second = await request('/api/auth/login', { method: 'POST', body: { phone: '+380501112233', password: 'first-pass-1' } });
  const tokenB = second.payload.token;

  const withoutCurrent = await request('/api/auth/me', { method: 'PATCH', token: tokenA, body: { password: 'second-pass-2' } });
  assert.equal(withoutCurrent.response.status, 403);
  const wrongCurrent = await request('/api/auth/me', {
    method: 'PATCH',
    token: tokenA,
    body: { password: 'second-pass-2', currentPassword: 'nope-nope' },
  });
  assert.equal(wrongCurrent.response.status, 403);
  const phoneWithoutCurrent = await request('/api/auth/me', { method: 'PATCH', token: tokenA, body: { phone: '+380509998877' } });
  assert.equal(phoneWithoutCurrent.response.status, 403);

  const changed = await request('/api/auth/me', {
    method: 'PATCH',
    token: tokenA,
    body: { password: 'second-pass-2', currentPassword: 'first-pass-1' },
  });
  assert.equal(changed.response.status, 200);
  assert.equal((await request('/api/auth/me', { token: tokenA })).response.status, 200);
  assert.equal((await request('/api/auth/me', { token: tokenB })).response.status, 401);

  const oldLogin = await request('/api/auth/login', { method: 'POST', body: { phone: '+380501112233', password: 'first-pass-1' } });
  assert.equal(oldLogin.response.status, 401);
  const newLogin = await request('/api/auth/login', { method: 'POST', body: { phone: '+380501112233', password: 'second-pass-2' } });
  assert.equal(newLogin.response.status, 200);
});

test('unknown phone and wrong password return the same error', async () => {
  const unknown = await request('/api/auth/login', { method: 'POST', body: { phone: '+380931234567', password: 'whatever-1' } });
  const wrong = await request('/api/auth/login', { method: 'POST', body: { phone: '+380501112233', password: 'whatever-1' } });
  assert.equal(unknown.response.status, 401);
  assert.equal(wrong.response.status, 401);
  assert.deepEqual(unknown.payload, wrong.payload);
});

test('non-object JSON bodies are rejected and security headers are set', async () => {
  const arrayBody = await request('/api/quote', { method: 'POST', body: [] });
  assert.equal(arrayBody.response.status, 400);
  const nullBody = await fetch(`${baseUrl}/api/quote`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: 'null' });
  assert.equal(nullBody.status, 400);
  const health = await request('/api/health');
  assert.equal(health.response.headers.get('x-content-type-options'), 'nosniff');
  assert.equal(health.response.headers.get('x-frame-options'), 'DENY');
  assert.match(health.response.headers.get('content-security-policy'), /default-src 'none'/);
});

test('production refuses default or short admin passwords', () => {
  for (const adminPassword of ['admin123', 'change-this-before-production', 'short-pass']) {
    assert.throws(
      () => createApp({ nodeEnv: 'production', databasePath: ':memory:', adminPassword }),
      /ADMIN_PASSWORD/,
    );
  }
});

test('price list migration updates an existing database once and keeps custom products', async () => {
  const { mkdtempSync, rmSync } = await import('node:fs');
  const { tmpdir } = await import('node:os');
  const { join } = await import('node:path');
  const { DatabaseSync } = await import('node:sqlite');
  const dir = mkdtempSync(join(tmpdir(), 'toffipacks-'));
  const path = join(dir, 'db.sqlite');
  try {
    // База «старої» версії: без колонки article, зі старими цінами та власним товаром.
    const legacy = new DatabaseSync(path);
    legacy.exec(`
      CREATE TABLE products (id TEXT PRIMARY KEY, number TEXT NOT NULL UNIQUE COLLATE NOCASE, name TEXT NOT NULL,
        length_mm INTEGER NOT NULL, width_mm INTEGER NOT NULL, height_mm INTEGER NOT NULL, base_price REAL NOT NULL,
        source_quantity INTEGER, active INTEGER NOT NULL DEFAULT 1, created_at TEXT NOT NULL, updated_at TEXT NOT NULL, deleted_at TEXT);
      CREATE TABLE order_items (id INTEGER PRIMARY KEY AUTOINCREMENT, order_id TEXT NOT NULL, product_id TEXT,
        product_number TEXT NOT NULL, length_mm INTEGER NOT NULL, width_mm INTEGER NOT NULL, height_mm INTEGER NOT NULL,
        quantity INTEGER NOT NULL, unit_price REAL NOT NULL, total REAL NOT NULL, price_type TEXT NOT NULL);
      INSERT INTO products VALUES ('box-101', '101', 'Самозбірна коробка №101', 178, 115, 48, 4, 800, 1, 'x', 'x', NULL);
      INSERT INTO products VALUES ('box-301', '301', 'Самозбірна коробка №301', 165, 100, 30, 5, 1000, 1, 'x', 'x', NULL);
      INSERT INTO products VALUES ('box-custom', 'C1', 'Своя', 100, 100, 100, 3, NULL, 1, 'x', 'x', NULL);
    `);
    legacy.close();

    const migrated = createApp({ databasePath: path, adminPassword: 'admin123' });
    const price = (id) => migrated.db.prepare('SELECT base_price, article FROM products WHERE id = ?').get(id);
    assert.equal(price('box-101').base_price, 6.8);
    assert.equal(price('box-301').base_price, 7.4);
    assert.equal(price('box-301').article, '294');
    assert.equal(price('box-custom').base_price, 3);

    // Повторний запуск із тією ж версією прайсу не перетирає ручні зміни менеджера.
    migrated.db.prepare("UPDATE products SET base_price = 7.1 WHERE id = 'box-301'").run();
    await new Promise((resolve) => migrated.server.listen(0, '127.0.0.1', resolve));
    await migrated.close();
    const reopened = createApp({ databasePath: path, adminPassword: 'admin123' });
    assert.equal(reopened.db.prepare("SELECT base_price FROM products WHERE id = 'box-301'").get().base_price, 7.1);
    await new Promise((resolve) => reopened.server.listen(0, '127.0.0.1', resolve));
    await reopened.close();
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
