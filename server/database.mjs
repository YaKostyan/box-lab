import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { PRICE_LIST_VERSION, products as seedProducts } from '../src/data.ts';
import { createId, hashPassword } from './security.mjs';

const SCHEMA = `
PRAGMA foreign_keys = ON;
PRAGMA journal_mode = WAL;
PRAGMA busy_timeout = 5000;

CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  number TEXT NOT NULL UNIQUE COLLATE NOCASE,
  article TEXT NOT NULL DEFAULT '',
  name TEXT NOT NULL,
  length_mm INTEGER NOT NULL CHECK (length_mm > 0),
  width_mm INTEGER NOT NULL CHECK (width_mm > 0),
  height_mm INTEGER NOT NULL CHECK (height_mm > 0),
  base_price REAL NOT NULL CHECK (base_price > 0),
  source_quantity INTEGER,
  active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  deleted_at TEXT
);

CREATE TABLE IF NOT EXISTS accounts (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL UNIQUE,
  company TEXT NOT NULL DEFAULT '',
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('client', 'admin')),
  partner INTEGER NOT NULL DEFAULT 0,
  fixed_markup REAL NOT NULL DEFAULT 0.5 CHECK (fixed_markup >= 0 AND fixed_markup < 1),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  disabled_at TEXT
);

CREATE TABLE IF NOT EXISTS sessions (
  id TEXT PRIMARY KEY,
  account_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  token_hash TEXT NOT NULL UNIQUE,
  created_at TEXT NOT NULL,
  expires_at TEXT NOT NULL,
  last_seen_at TEXT NOT NULL,
  revoked_at TEXT
);

CREATE INDEX IF NOT EXISTS sessions_account_idx ON sessions(account_id);
CREATE INDEX IF NOT EXISTS sessions_expiry_idx ON sessions(expires_at);

CREATE TABLE IF NOT EXISTS account_product_prices (
  account_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  unit_price REAL NOT NULL CHECK (unit_price > 0 AND unit_price <= 10000),
  updated_at TEXT NOT NULL,
  PRIMARY KEY (account_id, product_id)
);

CREATE INDEX IF NOT EXISTS account_product_prices_product_idx ON account_product_prices(product_id);

CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY,
  created_at TEXT NOT NULL,
  customer_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  company TEXT NOT NULL DEFAULT '',
  comment TEXT NOT NULL DEFAULT '',
  account_id TEXT REFERENCES accounts(id) ON DELETE SET NULL,
  total REAL NOT NULL CHECK (total >= 0),
  status TEXT NOT NULL CHECK (status IN ('Нова', 'У роботі', 'Уточнення', 'Підтверджена', 'Закрита')),
  manager_note TEXT NOT NULL DEFAULT '',
  deleted_at TEXT
);

CREATE INDEX IF NOT EXISTS orders_created_idx ON orders(created_at DESC);
CREATE INDEX IF NOT EXISTS orders_account_idx ON orders(account_id, created_at DESC);
CREATE INDEX IF NOT EXISTS orders_status_idx ON orders(status, created_at DESC);

CREATE TABLE IF NOT EXISTS order_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id TEXT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id TEXT REFERENCES products(id) ON DELETE SET NULL,
  product_number TEXT NOT NULL,
  product_article TEXT NOT NULL DEFAULT '',
  length_mm INTEGER NOT NULL,
  width_mm INTEGER NOT NULL,
  height_mm INTEGER NOT NULL,
  quantity INTEGER NOT NULL CHECK (quantity BETWEEN 1 AND 50000),
  unit_price REAL NOT NULL CHECK (unit_price >= 0),
  total REAL NOT NULL CHECK (total >= 0),
  price_type TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS order_items_order_idx ON order_items(order_id);

CREATE TABLE IF NOT EXISTS order_status_history (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id TEXT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  status TEXT NOT NULL,
  at TEXT NOT NULL,
  actor_id TEXT REFERENCES accounts(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS audit_log (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  actor_id TEXT REFERENCES accounts(id) ON DELETE SET NULL,
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id TEXT NOT NULL,
  details_json TEXT NOT NULL DEFAULT '{}',
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS audit_created_idx ON audit_log(created_at DESC);

CREATE TABLE IF NOT EXISTS app_meta (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
`;

export function createDatabase({ path, adminPhone, adminPassword }) {
  if (path !== ':memory:') mkdirSync(dirname(path), { recursive: true });
  const db = new DatabaseSync(path);
  db.exec(SCHEMA);
  addMissingColumns(db);
  seedCatalog(db);
  seedAdmin(db, adminPhone, adminPassword);
  applyPriceList(db);
  return db;
}

// Бази, створені до появи артикулів, отримують нові колонки без втрати даних.
function addMissingColumns(db) {
  const ensure = (table, column, definition) => {
    const exists = db.prepare(`PRAGMA table_info(${table})`).all().some((info) => info.name === column);
    if (!exists) db.exec(`ALTER TABLE ${table} ADD COLUMN ${column} ${definition}`);
  };
  ensure('products', 'article', "TEXT NOT NULL DEFAULT ''");
  ensure('order_items', 'product_article', "TEXT NOT NULL DEFAULT ''");
}

// Одноразово застосовує поточний прайс-лист (ціни й артикули) до стандартних коробок.
// Власні товари менеджера не змінюються; повторний запуск із тією ж версією нічого не робить.
function applyPriceList(db) {
  const applied = db.prepare("SELECT value FROM app_meta WHERE key = 'price_list_version'").get();
  if (applied?.value === PRICE_LIST_VERSION) return;
  const now = new Date().toISOString();
  const update = db.prepare('UPDATE products SET base_price = ?, article = ?, updated_at = ? WHERE id = ? AND deleted_at IS NULL');
  transaction(db, () => {
    let updated = 0;
    for (const product of seedProducts) {
      updated += Number(update.run(product.basePrice, product.article ?? '', now, product.id).changes);
    }
    db.prepare(`
      INSERT INTO app_meta (key, value, updated_at) VALUES ('price_list_version', ?, ?)
      ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at
    `).run(PRICE_LIST_VERSION, now);
    db.prepare('INSERT INTO audit_log (actor_id, action, entity_type, entity_id, details_json, created_at) VALUES (NULL, ?, ?, ?, ?, ?)')
      .run('apply_price_list', 'product', 'catalog', JSON.stringify({ version: PRICE_LIST_VERSION, updated }), now);
  });
}

function seedCatalog(db) {
  const count = db.prepare('SELECT COUNT(*) AS count FROM products WHERE deleted_at IS NULL').get().count;
  if (count > 0) return;
  const now = new Date().toISOString();
  const insert = db.prepare(`
    INSERT INTO products
      (id, number, article, name, length_mm, width_mm, height_mm, base_price, source_quantity, active, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?)
  `);
  transaction(db, () => {
    for (const product of seedProducts) {
      insert.run(
        product.id,
        product.number,
        product.article ?? '',
        product.name,
        product.dimensions.length,
        product.dimensions.width,
        product.dimensions.height,
        product.basePrice,
        product.sourceQuantity ?? null,
        now,
        now,
      );
    }
  });
}

function seedAdmin(db, phone, password) {
  const existing = db.prepare("SELECT id FROM accounts WHERE role = 'admin' LIMIT 1").get();
  if (existing) return;
  const now = new Date().toISOString();
  db.prepare(`
    INSERT INTO accounts
      (id, name, phone, company, password_hash, role, partner, fixed_markup, created_at, updated_at)
    VALUES (?, ?, ?, 'ToffiPacks', ?, 'admin', 0, 0.5, ?, ?)
  `).run(createId('account'), 'Адміністратор ToffiPacks', phone, hashPassword(password), now, now);
}

export function transaction(db, action) {
  db.exec('BEGIN IMMEDIATE');
  try {
    const result = action();
    db.exec('COMMIT');
    return result;
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}

export function closeDatabase(db) {
  try {
    db.exec('PRAGMA optimize');
  } finally {
    db.close();
  }
}
