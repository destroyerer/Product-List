
import React, { useState, useEffect, useMemo } from 'react';
import { fetchProducts, Product } from '../api.ts';
import ProductCard from '../components/ProductCard.tsx';

export default function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [debounced, setDebounced] = useState("");
  const [loading, setLoading] = useState(true);

  
  useEffect(() => {
    fetchProducts().then(data => {
      setProducts(data); // Products found from API
      setLoading(false); // Turn off loading state
    });
  }, []);
 // "Search should be performed automatically once the user stops writing"
  useEffect(() => {
    const handler = setTimeout(() => setDebounced(search.trim()), 500);
    return () => clearTimeout(handler); // Cleans up previous timeout
  }, [search]);

  // "The page should have a search input that filters products without page refresh"
  const filtered = useMemo(() => {
    if (!debounced) return products;
    const q = debounced.toLowerCase(); // User-friendly case-insensitive search
    return products.filter(p =>
      p.title.toLowerCase().includes(q) || 
      p.category.toLowerCase().includes(q)
    );
  }, [products, debounced]);           // Runs whenever one of two changes

  return (
    <div className="container">
      <input
        className="search"
        placeholder="Search product..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="grid">
          {filtered.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
