import React, { useState } from 'react';

export default function ProductsPage() {
  const [cart, setCart] = useState([]);

  const products = [
    { id: 1, title: 'Computer Networks', price: 1800, image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794' },
    { id: 2, title: 'Database Systems', price: 2000, image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba' },
    { id: 3, title: 'Programming in Python', price: 1500, image: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353' }
  ];

  function addToCart(product) {
    setCart(prev => [...prev, product]);
    alert(`${product.title} added to cart!`);
  }

  return (
    <div className="container">
      <h2>Available Books</h2>
      <div className="grid">
        {products.map(p => (
          <div className="card" key={p.id}>
            <img src={p.image} alt={p.title} style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '6px' }} />
            <h3>{p.title}</h3>
            <p>Ksh {p.price}</p>
            <button className="btn" onClick={() => addToCart(p)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}
