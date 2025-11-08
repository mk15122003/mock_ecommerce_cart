import React from 'react';

export default function ProductGrid({ products = [], onAdd }) {
  return (
    <div className="product-grid">
      {products.map(p => (
        <div key={p.id} className="product-card">
          <div style={{
            height: 150,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(135deg, #f5f5f5, #e0e0e0)',
            marginBottom: '1rem',
            borderRadius: '6px',
            position: 'relative'
          }}>
            <span style={{
              fontSize: '0.9rem',
              color: '#666',
              fontWeight: '500'
            }}>
              {p.name.charAt(0).toUpperCase()}
            </span>
            <div style={{
              position: 'absolute',
              top: '8px',
              right: '8px',
              backgroundColor: '#ff9f43',
              color: 'white',
              padding: '2px 6px',
              borderRadius: '3px',
              fontSize: '0.7rem',
              fontWeight: 'bold'
            }}>
              NEW
            </div>
          </div>
          <div style={{ fontWeight: 600, marginBottom: '0.5rem', fontSize: '1rem' }}>{p.name}</div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            marginBottom: '0.5rem'
          }}>
            <span style={{
              fontSize: '1.2rem',
              color: '#2874f0',
              fontWeight: 'bold',
              marginRight: '0.5rem'
            }}>
              ₹{p.price.toFixed(2)}
            </span>
            <span style={{
              fontSize: '0.9rem',
              color: '#666',
              textDecoration: 'line-through'
            }}>
              ₹{(p.price * 1.2).toFixed(2)}
            </span>
            <span style={{
              fontSize: '0.8rem',
              color: '#388e3c',
              marginLeft: '0.5rem',
              fontWeight: 'bold'
            }}>
              17% off
            </span>
          </div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            marginBottom: '1rem',
            fontSize: '0.9rem',
            color: '#666'
          }}>
            <span>⭐⭐⭐⭐☆</span>
            <span style={{ marginLeft: '0.5rem' }}>(4.2)</span>
          </div>
          <button onClick={() => onAdd(p.id)} style={{
            width: '100%',
            padding: '0.75rem',
            backgroundColor: '#ff9f43',
            color: '#333',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontWeight: 'bold',
            transition: 'all 0.3s ease'
          }}>
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}
