// Product details page
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom'; 
import { fetchProductById, Product } from '../api.ts';

export default function ProductDetails() { // Getting product ID from URL
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const navigate = useNavigate();  

  useEffect(() => {
    if (id) {
      fetchProductById(id).then(setProduct);  // Fetch product by ID and set the state
    }
  }, [id]);

  if (!product) return <p>Loading...</p>;  

//"It should display product: name, price, category and description"
  return (
    <div className="container">
    
      <button onClick={() => navigate(-1)} className="back-button">← Back</button>

      <h1>{product.title}</h1> 
      <p><b>Price:</b> ${product.price}</p>
      <p><b>Category:</b> {product.category}</p>
      <p>{product.description}</p>
    </div>
  );
}
