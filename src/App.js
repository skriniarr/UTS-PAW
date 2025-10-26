import React, { useState } from 'react';
import './App.css'; // pastikan buat file App.css

function App() {
  const [products, setProducts] = useState([
    {
      id: 1,
      name: 'Jersey Juventus 2024/25 (Cartoon 1)',
      price: 799000,
      stock: 30,
      imageUrl: 'https://mir-s3-cdn-cf.behance.net/project_modules/1400/ef96af110000581.5fe12998a4716.png',
      description: 'Jersey tandang Juventus musim 2024/25 (Cartoon 1).',
      size: ['S', 'M', 'L', 'XL', 'XXL'],
    },
    {
      id: 2,
      name: 'Jersey Juventus 2024/25 (Cartoon 2)',
      price: 799000,
      stock: 30,
      imageUrl: 'https://www.juventus.com/images/image/private/t_editorial_landscape_12_desktop/f_auto/dev/e9vywehtxxw5umdsaav1.jpg',
      description: 'Jersey home Juventus musim 2024/25 (Cartoon 2).',
      size: ['S', 'M', 'L', 'XL', 'XXL'],
    },
  ]);

  return (
    <div className="App">
      <h1>Daftar Produk Jersey Juventus</h1>
      <div className="product-list">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <img src={product.imageUrl} alt={product.name} className="product-image" />
            <h2>{product.name}</h2>
            <p>{product.description}</p>
            <p>Harga: Rp {product.price.toLocaleString()}</p>
            <p>Stok: {product.stock}</p>
            <p>Ukuran: {product.size.join(', ')}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
