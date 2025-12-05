
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ProductList from './pages/ProductList.tsx';
import ProductDetails from './pages/ProductDetails.tsx';

export default function App() {
  return (
    <BrowserRouter>
      <div className="header">
        <h1>Product Catalog</h1>
      </div>

      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/product/:id" element={<ProductDetails />} />
      </Routes>
    </BrowserRouter>
  );
}
