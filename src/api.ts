// "Products should be fetched using any available free API with a product list"
import axios from 'axios';

export type Product = {
  id: number;
  title: string;
  price: number;
  category: string;
  description: string;
  image: string;
};

const BASE = "https://fakestoreapi.com"; 

export async function fetchProducts(): Promise<Product[]> {
  const res = await axios.get(`${BASE}/products`);
  return res.data;
}

export async function fetchProductById(id: string | number): Promise<Product> {
  const res = await axios.get(`${BASE}/products/${id}`);
  return res.data;
}
