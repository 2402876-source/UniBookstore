import React from 'react';
import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <div className="container">
      <h1>Welcome to UniBooks</h1>
      <p>Buy affordable textbooks and learning materials designed for university students.</p>
      <Link to="/products" className="btn">Shop Now</Link>
    </div>
  );
}
