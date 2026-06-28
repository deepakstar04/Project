import React from 'react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

const HomePage = () => {
  return (
    <main>
      <div className="product-grid">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
};

export default HomePage;