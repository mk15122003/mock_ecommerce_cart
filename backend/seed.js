const { db, init } = require('./db');
const { nanoid } = require('nanoid');

init();

const products = [
  { name: 'Vibe Headphones', price: 49.99 },
  { name: 'Vibe T-Shirt', price: 19.99 },
  { name: 'Vibe Mug', price: 9.99 },
  { name: 'Vibe Phone Case', price: 14.99 },
  { name: 'Vibe Stickers Pack', price: 4.99 },
  { name: 'Vibe Wireless Charger', price: 29.99 }
];

db.get('SELECT COUNT(*) as count FROM products', (err, row) => {
  if (err) { console.error(err); process.exit(1); }
  if (row.count === 0) {
    const stmt = db.prepare('INSERT INTO products(id,name,price) VALUES(?,?,?)');
    products.forEach(p => {
      stmt.run(nanoid(8), p.name, p.price);
    });
    stmt.finalize(() => {
      console.log('Seeded products');
      // close db after seeding
      db.close();
    });
  } else {
    console.log('Products already seeded');
    db.close();
  }
});
