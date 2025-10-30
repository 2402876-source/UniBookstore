import React from 'react';
import { Link } from 'react-router-dom';

export default function CartPage() {
  return (
    <div className="container">
      <h2>Your Shopping Cart</h2>
      <p>No backend is connected. Cart operations are local only.</p>
      <Link to="/checkout" className="btn">Proceed to Checkout</Link>
    </div>
  );
}
