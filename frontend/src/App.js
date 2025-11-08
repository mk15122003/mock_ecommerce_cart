import React, { useEffect, useState } from 'react';
import { fetchProducts, fetchCart, addToCart, removeFromCart, checkout } from './api';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import CartView from './components/CartView';
import CheckoutModal from './components/CheckoutModal';
import './index.css';

export default function App() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [showCheckout, setShowCheckout] = useState(false);
  const [receipt, setReceipt] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => { loadProducts(); loadCart(); }, []);

  useEffect(() => {
    const filtered = products.filter(p =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredProducts(filtered);
  }, [products, searchQuery]);

  async function loadProducts() { const p = await fetchProducts(); setProducts(p); setFilteredProducts(p); }
  async function loadCart() { const c = await fetchCart(); setCart(c); }

  async function handleAdd(productId) {
    await addToCart(productId, 1);
    await loadCart();
  }

  async function handleRemove(id) {
    await removeFromCart(id);
    await loadCart();
  }

  async function handleCheckout(formData) {
    const payload = {
      cartItems: cart.items.map(i => ({ id: i.id, qty: i.qty })),
      name: formData.name,
      email: formData.email
    };

    const res = await checkout(payload);
    if (res.receipt) {
      setReceipt(res.receipt);
      setShowCheckout(false);
      await loadCart();
    } else {
      alert('Checkout failed');
    }
  }

  const cartItemCount = cart.items.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div>
      <Header cartItemCount={cartItemCount} onSearch={setSearchQuery} />
      <Hero />
      <div className="app-container">
        <div className="product-section">
          <h2 className="mb-2">Products</h2>
          <ProductGrid products={filteredProducts} onAdd={handleAdd} />
        </div>
        <div className="cart-section">
          <h2 className="mb-2">Cart</h2>
          <CartView cart={cart} onRemove={handleRemove} onOpenCheckout={() => setShowCheckout(true)} />
        </div>
      </div>

      <CheckoutModal
        open={showCheckout}
        onClose={() => setShowCheckout(false)}
        onSubmit={handleCheckout}
      />

      {receipt && (
        <div className="receipt">
          <h3>Receipt</h3>
          <div className="mb-1">ID: {receipt.id} — {new Date(receipt.createdAt).toLocaleString()}</div>
          <div className="mb-2">Name: {receipt.name} | Email: {receipt.email}</div>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {receipt.items.map(it => (
              <li key={it.id} className="receipt-item">{it.name} x {it.qty} = ₹{(it.lineTotal).toFixed(2)}</li>
            ))}
          </ul>
          <div className="mt-2" style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>Total: ₹{receipt.total.toFixed(2)}</div>
        </div>
      )}
    </div>
  );
}
