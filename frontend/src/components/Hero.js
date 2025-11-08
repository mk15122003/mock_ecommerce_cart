import React from 'react';

export default function Hero() {
  return (
    <section style={{
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      padding: '3rem 1rem',
      textAlign: 'center',
      marginBottom: '2rem'
    }}>
      <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Welcome to Vibe Commerce</h2>
      <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>Discover amazing products at unbeatable prices</p>
      <button style={{
        backgroundColor: '#ff9f43',
        color: '#333',
        border: 'none',
        padding: '1rem 2rem',
        fontSize: '1.1rem',
        borderRadius: '5px',
        cursor: 'pointer',
        fontWeight: 'bold'
      }}>
        Shop Now
      </button>
    </section>
  );
}
