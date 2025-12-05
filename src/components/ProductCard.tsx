//Products shown when searching
import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../api.ts';

export default function ProductCard({ product }: { product: Product }) { // "Clicking on a product should redirect to product details page"
  return (
    <Link to={`/product/${product.id}`} className="card"> 
      <h3>{product.title}</h3>
      <p>{product.category}</p>
      <strong>${product.price}</strong>
    </Link>
  );
}
