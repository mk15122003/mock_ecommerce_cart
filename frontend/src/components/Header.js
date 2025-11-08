import React from 'react';

export default function Header({ cartItemCount, onSearch }) {
  return (
    <header style={{
      backgroundColor: '#2874f0',
      color: 'white',
      padding: '0.5rem 1rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <h1 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 'bold' }}>Vibe Commerce</h1>
      </div>
      <div style={{ flex: 1, maxWidth: '500px', margin: '0 2rem' }}>
        <input
          type="text"
          placeholder="Search for products..."
          onChange={(e) => onSearch(e.target.value)}
          style={{
            width: '100%',
            padding: '0.5rem',
            border: 'none',
            borderRadius: '4px',
            fontSize: '1rem'
          }}
        />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button style={{
          background: 'none',
          border: 'none',
          color: 'white',
          cursor: 'pointer',
          fontSize: '1rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}>
          <span>Cart</span>
          {cartItemCount > 0 && (
            <span style={{
              backgroundColor: '#ff9f43',
              color: '#333',
              borderRadius: '50%',
              padding: '0.2rem 0.5rem',
              fontSize: '0.8rem',
              fontWeight: 'bold'
            }}>
              {cartItemCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
