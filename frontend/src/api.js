const BASE = process.env.REACT_APP_API_BASE || '';

export async function fetchProducts() {
  const r = await fetch(`${BASE}/api/products`);
  return r.json();
}

export async function fetchCart() {
  const r = await fetch(`${BASE}/api/cart`);
  return r.json();
}

export async function addToCart(productId, qty = 1) {
  const r = await fetch(`${BASE}/api/cart`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ productId, qty })
  });
  return r.json();
}

export async function removeFromCart(id) {
  const r = await fetch(`${BASE}/api/cart/${id}`, { method: 'DELETE' });
  return r.json();
}

export async function checkout(payload) {
  const r = await fetch(`${BASE}/api/checkout`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  return r.json();
}
