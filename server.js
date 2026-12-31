const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 8765;

const DATA_DIR = path.join(__dirname, 'data');
const PRODUCTS_FILE = path.join(DATA_DIR, 'products.json');
const STORE_FILE = path.join(DATA_DIR, 'store.json');
const TICKETS_FILE = path.join(DATA_DIR, 'tickets.json');

app.use(express.json({ limit: '5mb' }));

// Prevent direct static access to /data (keeps admin PIN private)
app.use('/data', (_req, res) => {
  res.status(403).json({ error: 'Forbidden' });
});

// Serve index.html with absolute OG/Twitter Card URLs so X/Twitter crawler renders the big preview card
app.get(['/', '/index.html'], (req, res) => {
  const indexPath = path.join(__dirname, 'index.html');
  let html = fs.readFileSync(indexPath, 'utf8');
  const proto = String(req.headers['x-forwarded-proto'] || req.protocol || 'http').split(',')[0].trim();
  const host = String(req.headers['x-forwarded-host'] || req.get('host') || `localhost:${PORT}`).split(',')[0].trim();
  const origin = `${proto}://${host}`;
  html = html
    .replace(/(<meta\s+property="og:url"\s+content=")\/(")/i, `$1${origin}/$2`)
    .replace(/(<meta\s+(?:property="og:image"|name="twitter:image")\s+content=")\/assets\/og-card\.png(")/gi, `$1${origin}/assets/og-card.png$2`);
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.send(html);
});

// Serve static frontend files
app.use(express.static(__dirname, { index: 'index.html' }));

// JSON File Helpers
function readJson(filePath, fallback) {
  try {
    const raw = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function writeJson(filePath, data) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

// Admin PIN Middleware
function requireAdmin(req, res, next) {
  const store = readJson(STORE_FILE, { pin: '1234' });
  const pin = String(req.headers['x-admin-pin'] || '');
  if (!pin || pin !== String(store.pin || '1234')) {
    return res.status(401).json({ error: 'PIN Admin tidak valid' });
  }
  next();
}

// =========================================================
// PUBLIC & ADMIN API ROUTES
// =========================================================

// 1. Products (Load from data/products.json)
app.get('/api/products', (_req, res) => {
  const products = readJson(PRODUCTS_FILE, []);
  res.json(products);
});

app.post('/api/products', requireAdmin, (req, res) => {
  const products = readJson(PRODUCTS_FILE, []);
  const item = req.body;
  if (!item || !item.name || !Array.isArray(item.variants) || item.variants.length === 0) {
    return res.status(400).json({ error: 'Nama aplikasi dan minimal 1 paket wajib diisi' });
  }
  const id =
    item.id ||
    item.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Date.now().toString(36).slice(-3);
  const newProduct = { ...item, id };
  products.unshift(newProduct);
  writeJson(PRODUCTS_FILE, products);
  res.status(201).json(newProduct);
});

app.put('/api/products/:id', requireAdmin, (req, res) => {
  const products = readJson(PRODUCTS_FILE, []);
  const idx = products.findIndex((p) => p.id === req.params.id);
  if (idx === -1) {
    return res.status(404).json({ error: 'Aplikasi tidak ditemukan' });
  }
  products[idx] = { ...products[idx], ...req.body, id: req.params.id };
  writeJson(PRODUCTS_FILE, products);
  res.json(products[idx]);
});

app.delete('/api/products/:id', requireAdmin, (req, res) => {
  const products = readJson(PRODUCTS_FILE, []);
  const filtered = products.filter((p) => p.id !== req.params.id);
  if (filtered.length === products.length) {
    return res.status(404).json({ error: 'Aplikasi tidak ditemukan' });
  }
  writeJson(PRODUCTS_FILE, filtered);
  res.json({ ok: true });
});

// 2. Store Profile & Vouchers (data/store.json)
app.get('/api/store', (_req, res) => {
  const store = readJson(STORE_FILE, {});
  const { pin: _hiddenPin, ...publicStore } = store;
  res.json(publicStore);
});

app.put('/api/store', requireAdmin, (req, res) => {
  const current = readJson(STORE_FILE, { pin: '1234', vouchers: {} });
  const next = {
    ...current,
    ...req.body,
    pin: req.body.pin ? String(req.body.pin) : current.pin
  };
  writeJson(STORE_FILE, next);
  const { pin: _hiddenPin, ...publicStore } = next;
  res.json(publicStore);
});

// 3. Verify Admin PIN
app.post('/api/admin/verify', (req, res) => {
  const store = readJson(STORE_FILE, { pin: '1234' });
  const entered = String(req.body?.pin || '');
  if (entered === String(store.pin || '1234')) {
    return res.json({ ok: true });
  }
  res.status(401).json({ ok: false, error: 'PIN salah' });
});

// 4. Warranty Tickets (data/tickets.json)
app.get('/api/tickets', (_req, res) => {
  const tickets = readJson(TICKETS_FILE, {});
  res.json(tickets);
});

app.get('/api/tickets/:id', (req, res) => {
  const tickets = readJson(TICKETS_FILE, {});
  const ticket = tickets[String(req.params.id || '').toUpperCase()];
  if (!ticket) return res.status(404).json({ error: 'Tiket tidak ditemukan' });
  res.json(ticket);
});

app.post('/api/tickets', (req, res) => {
  const tickets = readJson(TICKETS_FILE, {});
  const { id, order, email, issue, stage, status, createdAt } = req.body || {};
  if (!order || !email || !issue) {
    return res.status(400).json({ error: 'Data klaim garansi belum lengkap' });
  }
  const ticketId =
    (id && String(id).toUpperCase()) ||
    'GRN-' + Math.random().toString(36).substring(2, 8).toUpperCase();
  const ticket = {
    id: ticketId,
    order: String(order),
    email: String(email),
    issue: String(issue),
    stage: Number(stage) || 1,
    status: status || 'Tiket dibuat — menunggu konfirmasi admin',
    createdAt: createdAt || new Date().toLocaleDateString('id-ID')
  };
  tickets[ticketId] = ticket;
  writeJson(TICKETS_FILE, tickets);
  res.status(201).json(ticket);
});

app.patch('/api/tickets/:id', requireAdmin, (req, res) => {
  const tickets = readJson(TICKETS_FILE, {});
  const key = String(req.params.id || '').toUpperCase();
  if (!tickets[key]) return res.status(404).json({ error: 'Tiket tidak ditemukan' });
  tickets[key] = { ...tickets[key], ...req.body, id: key };
  writeJson(TICKETS_FILE, tickets);
  res.json(tickets[key]);
});

app.delete('/api/tickets/:id', requireAdmin, (req, res) => {
  const tickets = readJson(TICKETS_FILE, {});
  const key = String(req.params.id || '').toUpperCase();
  if (!tickets[key]) return res.status(404).json({ error: 'Tiket tidak ditemukan' });
  delete tickets[key];
  writeJson(TICKETS_FILE, tickets);
  res.json({ ok: true });
});

// 5. Bulk Import (Admin Backup Restore)
app.post('/api/import', requireAdmin, (req, res) => {
  const { store: nextStore, products: nextProducts, vouchers: nextVouchers, tickets: nextTickets } = req.body || {};
  if (Array.isArray(nextProducts)) {
    writeJson(PRODUCTS_FILE, nextProducts);
  }
  if (nextStore || nextVouchers) {
    const current = readJson(STORE_FILE, { pin: '1234', vouchers: {} });
    const merged = {
      ...current,
      ...(nextStore || {}),
      vouchers: nextVouchers || (nextStore && nextStore.vouchers) || current.vouchers
    };
    writeJson(STORE_FILE, merged);
  }
  if (nextTickets && typeof nextTickets === 'object') {
    writeJson(TICKETS_FILE, nextTickets);
  }
  res.json({ ok: true });
});

app.listen(PORT, '127.0.0.1', () => {
  console.log(`Momo's Shop Express server running at http://localhost:${PORT}`);
});
