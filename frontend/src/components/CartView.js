import React from 'react';

export default function CartView({ cart = { items: [], total: 0 }, onRemove, onOpenCheckout }) {
  return (
    <div className="cart-view">
      {cart.items.length === 0 ? (
        <div className="text-center" style={{ color: '#9e9e9e', padding: '2rem 0' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🛒</div>
          <div>Your cart is empty</div>
          <div style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>Add some products to get started!</div>
        </div>
      ) : (
        <div>
          <div style={{ marginBottom: '1rem', fontSize: '0.9rem', color: '#666' }}>
            {cart.items.length} item{cart.items.length > 1 ? 's' : ''} in cart
          </div>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {cart.items.map(i => (
              <li key={i.id} className="cart-item">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, marginBottom: '0.5rem', fontSize: '1rem' }}>{i.name}</div>
                    <div style={{ color: '#666', fontSize: '0.9rem' }}>
                      Qty: {i.qty} × ₹{i.price.toFixed(2)} = ₹{(i.qty * i.price).toFixed(2)}
                    </div>
                  </div>
                  <div>
                    <button
                      onClick={() => onRemove(i.id)}
                      style={{
                        backgroundColor: '#e74c3c',
                        color: 'white',
                        border: 'none',
                        padding: '0.5rem 0.75rem',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '0.8rem',
                        transition: 'background-color 0.3s ease'
                      }}
                      onMouseOver={(e) => e.target.style.backgroundColor = '#c0392b'}
                      onMouseOut={(e) => e.target.style.backgroundColor = '#e74c3c'}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div style={{
            marginTop: '1.5rem',
            paddingTop: '1rem',
            borderTop: '1px solid #e0e0e0',
            fontSize: '1.2rem',
            fontWeight: 'bold',
            color: '#2874f0'
          }}>
            Total: ₹{cart.total.toFixed(2)}
          </div>
          <div style={{ marginTop: '1.5rem' }}>
            <button
              onClick={onOpenCheckout}
              style={{
                width: '100%',
                padding: '0.75rem',
                backgroundColor: '#ff9f43',
                color: '#333',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontWeight: 'bold',
                fontSize: '1rem',
                transition: 'all 0.3s ease'
              }}
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
