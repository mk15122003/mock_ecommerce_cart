const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const { db, init } = require('./db');
const { nanoid } = require('nanoid');

init();

const app = express();
app.use(cors());
app.use(bodyParser.json());

// GET /api/products
app.get('/api/products', (req, res) => {
  db.all('SELECT * FROM products', (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// GET /api/cart
app.get('/api/cart', (req, res) => {
  db.all('SELECT * FROM cart', (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    const total = rows.reduce((s, r) => s + r.price * r.qty, 0);
    res.json({ items: rows, total });
  });
});

// POST /api/cart -> { productId, qty }
app.post('/api/cart', (req, res) => {
  const { productId, qty } = req.body;
  if (!productId || !qty) return res.status(400).json({ error: 'productId and qty required' });

  db.get('SELECT * FROM products WHERE id = ?', [productId], (err, product) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!product) return res.status(404).json({ error: 'Product not found' });

    db.get('SELECT * FROM cart WHERE productId = ?', [productId], (err, existing) => {
      if (err) return res.status(500).json({ error: err.message });
      if (existing) {
        const newQty = existing.qty + qty;
        db.run('UPDATE cart SET qty = ? WHERE id = ?', [newQty, existing.id], function (e) {
          if (e) return res.status(500).json({ error: e.message });
          res.json({ message: 'Updated cart', id: existing.id, qty: newQty });
        });
      } else {
        const id = nanoid(8);
        db.run(
          'INSERT INTO cart(id, productId, qty, name, price) VALUES(?,?,?,?,?)',
          [id, productId, qty, product.name, product.price],
          function (e) {
            if (e) return res.status(500).json({ error: e.message });
            res.json({ message: 'Added to cart', id });
          }
        );
      }
    });
  });
});

// DELETE /api/cart/:id
app.delete('/api/cart/:id', (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM cart WHERE id = ?', [id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Removed', deleted: this.changes });
  });
});

// POST /api/checkout -> { cartItems: [{id, qty}] , name, email }
app.post('/api/checkout', (req, res) => {
  const { cartItems, name, email } = req.body;
  if (!Array.isArray(cartItems) || cartItems.length === 0) return res.status(400).json({ error: 'cartItems required' });

  const placeholders = cartItems.map(() => '?').join(',');
  const ids = cartItems.map(i => i.id);

  db.all(`SELECT * FROM cart WHERE id IN (${placeholders})`, ids, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    if (rows.length === 0) return res.status(400).json({ error: 'No matching cart items' });

    let total = 0;
    const lineItems = rows.map(row => {
      const reqItem = cartItems.find(ci => ci.id === row.id);
      const usedQty = reqItem ? reqItem.qty : row.qty;
      const lineTotal = usedQty * row.price;
      total += lineTotal;
      return { id: row.id, name: row.name, price: row.price, qty: usedQty, lineTotal };
    });

    const receipt = { id: nanoid(10), name: name || '', email: email || '', items: lineItems, total, createdAt: new Date().toISOString() };

    db.run('INSERT INTO receipts(id,payload,total,createdAt) VALUES(?,?,?,?)', [receipt.id, JSON.stringify(receipt), total, receipt.createdAt], function (e) {
      if (e) return res.status(500).json({ error: e.message });

      const delPlaceholders = ids.map(() => '?').join(',');
      db.run(`DELETE FROM cart WHERE id IN (${delPlaceholders})`, ids, function (dErr) {
        if (dErr) console.error('Failed to clear cart items', dErr);
        res.json({ receipt });
      });
    });
  });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`API listening on http://localhost:${PORT}`));
