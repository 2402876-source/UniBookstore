import React from 'react';

export default function CheckoutPage() {
  return (
    <div className="container">
      <h2>Checkout Page</h2>
      <p>This is a mock checkout page. Payment options such as M-Pesa, Card, or PayPal can be shown here.</p>
      <form style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: '400px' }}>
        <input type="text" placeholder="Full Name" required />
        <input type="email" placeholder="Email" required />
        <input type="text" placeholder="Address" required />
        <button className="btn">Confirm Order</button>
      </form>
    </div>
  );
}
