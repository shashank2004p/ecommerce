/**
 * Fetch products list with optional filters/sort.
 * Replace with real API when backend is ready.
 */
import { useState, useEffect, useCallback } from 'react';
import { productsApi } from '../services/api';

// Dummy data when API is not available
const DUMMY_PRODUCTS = [
  { id: '1', name: '10K mAh Power Bank', price: 1299, salePrice: 999, category: 'powerbanks', brand: 'Xiaomi', image: 'https://placehold.co/400x400?text=PowerBank', inStock: true, createdAt: '2024-01-15' },
  { id: '2', name: '32GB USB 3.0 Pen Drive', price: 599, salePrice: 449, category: 'pendrives', brand: 'SanDisk', image: 'https://placehold.co/400x400?text=Pendrive', inStock: true, createdAt: '2024-02-01' },
  { id: '3', name: 'Wireless Bluetooth Headphones', price: 2499, salePrice: 1799, category: 'headphones', brand: 'Boat', image: 'https://placehold.co/400x400?text=Headphones', inStock: true, createdAt: '2024-01-20' },
  { id: '4', name: 'Mobile Phone Holder', price: 299, salePrice: 199, category: 'mobile-accessories', brand: 'Generic', image: 'https://placehold.co/400x400?text=Holder', inStock: true, createdAt: '2024-02-10' },
  { id: '5', name: 'USB-C Hub 7-in-1', price: 3499, salePrice: 2799, category: 'computer-accessories', brand: 'Portronics', image: 'https://placehold.co/400x400?text=Hub', inStock: true, createdAt: '2024-01-05' },
  { id: '6', name: '20W Fast Charger', price: 899, salePrice: 699, category: 'mobile-accessories', brand: 'Ambrane', image: 'https://placehold.co/400x400?text=Charger', inStock: true, createdAt: '2024-02-08' },
];

function useDummyProducts(params) {
  let list = [...DUMMY_PRODUCTS];
  const { category, brand, minPrice, maxPrice, sort } = params || {};
  if (category) list = list.filter((p) => p.category === category);
  if (brand) list = list.filter((p) => p.brand === brand);
  if (minPrice != null) list = list.filter((p) => (p.salePrice ?? p.price) >= minPrice);
  if (maxPrice != null) list = list.filter((p) => (p.salePrice ?? p.price) <= maxPrice);
  if (sort === 'price_asc') list.sort((a, b) => (a.salePrice ?? a.price) - (b.salePrice ?? b.price));
  if (sort === 'price_desc') list.sort((a, b) => (b.salePrice ?? b.price) - (a.salePrice ?? a.price));
  if (sort === 'newest') list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  return list;
}

export function useProducts(params = {}) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await productsApi.list(params);
      setData(res.data?.data?.products ?? res.data?.products ?? res.data ?? []);
    } catch (err) {
      setError(err.message || 'Failed to load products');
      setData(useDummyProducts(params));
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(params)]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return { products: data, loading, error, refetch: fetchProducts };
}

export function useProduct(id) {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    setError(null);
    productsApi
      .getById(id)
      .then((res) => {
        if (!cancelled) setProduct(res.data?.data ?? res.data);
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err.message || 'Product not found');
          const dummy = DUMMY_PRODUCTS.find((p) => p.id === id);
          if (dummy) setProduct(dummy);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, [id]);

  return { product, loading, error };
}

export function useHeroProduct() {
  const [hero, setHero] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    productsApi
      .getHero()
      .then((res) => {
        const data = res.data?.data ?? res.data;
        if (!cancelled && data) setHero(data);
      })
      .catch(() => {
        if (!cancelled) setHero(null);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, []);

  return { heroProduct: hero, loading };
}
