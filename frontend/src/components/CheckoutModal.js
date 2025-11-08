import React, { useState } from 'react';

export default function CheckoutModal({ open, onClose, onSubmit }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!name.trim()) newErrors.name = 'Name is required';
    if (!email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = 'Email is invalid';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
      onSubmit({ name, email });
      setName('');
      setEmail('');
      setErrors({});
    }
  };

  if (!open) return null;

  return (
    <div className="checkout-modal">
      <div className="checkout-modal-content">
        <h3 style={{ marginBottom: '1.5rem', textAlign: 'center', color: '#2874f0' }}>Secure Checkout</h3>
        <div style={{ marginBottom: '1rem' }}>
          <label style={{
            display: 'block',
            marginBottom: '0.5rem',
            fontWeight: 'bold',
            color: '#333'
          }}>
            Full Name
          </label>
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            style={{
              width: '100%',
              borderColor: errors.name ? '#e74c3c' : '#e0e0e0',
              borderWidth: '2px',
              borderStyle: 'solid'
            }}
            placeholder="Enter your full name"
          />
          {errors.name && (
            <div style={{
              color: '#e74c3c',
              fontSize: '0.875rem',
              marginTop: '0.25rem',
              display: 'flex',
              alignItems: 'center'
            }}>
              ⚠️ {errors.name}
            </div>
          )}
        </div>
        <div style={{ marginBottom: '1.5rem' }}>
          <label style={{
            display: 'block',
            marginBottom: '0.5rem',
            fontWeight: 'bold',
            color: '#333'
          }}>
            Email Address
          </label>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            style={{
              width: '100%',
              borderColor: errors.email ? '#e74c3c' : '#e0e0e0',
              borderWidth: '2px',
              borderStyle: 'solid'
            }}
            placeholder="Enter your email address"
          />
          {errors.email && (
            <div style={{
              color: '#e74c3c',
              fontSize: '0.875rem',
              marginTop: '0.25rem',
              display: 'flex',
              alignItems: 'center'
            }}>
              ⚠️ {errors.email}
            </div>
          )}
        </div>
        <div style={{
          backgroundColor: '#f5f5f5',
          padding: '1rem',
          borderRadius: '6px',
          marginBottom: '1.5rem',
          fontSize: '0.9rem',
          color: '#666'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '0.5rem' }}>
            <span style={{ marginRight: '0.5rem' }}>🔒</span>
            <strong>Secure Payment</strong>
          </div>
          <div>Your payment information is encrypted and secure.</div>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
          <button
            onClick={onClose}
            style={{
              backgroundColor: '#9e9e9e',
              color: 'white',
              border: 'none',
              padding: '0.75rem 1.5rem',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '1rem',
              transition: 'background-color 0.3s ease'
            }}
            onMouseOver={(e) => e.target.style.backgroundColor = '#757575'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#9e9e9e'}
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            style={{
              backgroundColor: '#ff9f43',
              color: '#333',
              border: 'none',
              padding: '0.75rem 1.5rem',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '1rem',
              fontWeight: 'bold',
              transition: 'all 0.3s ease'
            }}
          >
            Complete Purchase
          </button>
        </div>
      </div>
    </div>
  );
}
