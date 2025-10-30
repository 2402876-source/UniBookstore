import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import AboutPage from './pages/AboutPage';

export default function App() {
  return (
    <div>
      <header className="header">
        <div className="brand">
          <div className="logo">UB</div>
          <div>
            <div style={{ fontWeight: 700 }}>UniBooks</div>
            <div className="muted" style={{ fontSize: 12 }}>
              Affordable textbooks for university students
            </div>
          </div>
        </div>
        <nav className="nav">
          <Link to="/">Home</Link>
          <Link to="/products">Books</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/about">About</Link>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/about" element={<AboutPage />} />
      </Routes>

      <footer className="footer">© 2025 UniBooks. For academic demo use only.</footer>
    </div>
  );
}
