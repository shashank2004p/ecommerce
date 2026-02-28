/**
 * Fetch user orders. Uses API with dummy fallback.
 */
import { useState, useEffect, useCallback } from 'react';
import { ordersApi } from '../services/api';

const DUMMY_ORDERS = [
  { id: 'ORD001', status: 'delivered', total: 1799, createdAt: '2024-02-01T10:00:00Z', items: [{ product: { name: 'Wireless Bluetooth Headphones' }, quantity: 1 }] },
  { id: 'ORD002', status: 'shipped', total: 999, createdAt: '2024-02-05T14:30:00Z', items: [{ product: { name: '10K mAh Power Bank' }, quantity: 1 }] },
];

export function useOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await ordersApi.list();
      const payload = res.data?.data;
      setOrders(Array.isArray(payload?.orders) ? payload.orders : payload ?? res.data?.orders ?? res.data ?? []);
    } catch (_) {
      setOrders(DUMMY_ORDERS);
      setError(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  return { orders, loading, error, refetch: fetchOrders };
}

export function useOrder(id) {
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    ordersApi
      .getById(id)
      .then((res) => { if (!cancelled) setOrder(res.data?.data ?? res.data); })
      .catch(() => {
        if (!cancelled) {
          const dummy = DUMMY_ORDERS.find((o) => o.id === id);
          setOrder(dummy || null);
          if (!dummy) setError('Order not found');
        }
      })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [id]);

  return { order, loading, error };
}
