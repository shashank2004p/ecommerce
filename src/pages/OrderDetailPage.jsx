/**
 * Single order detail. Protected.
 */
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useOrder } from '../hooks/useOrders';
import { formatPrice, formatDate } from '../utils/format';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

export default function OrderDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, loading: authLoading } = useAuth();
  const { order, loading, error } = useOrder(id);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate('/login', { state: { from: `/orders/${id}` }, replace: true });
    }
  }, [isAuthenticated, authLoading, navigate, id]);

  if (authLoading) {
    return (
      <div className="container-tight py-16 flex justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-2 border-primary-500 border-t-transparent" />
      </div>
    );
  }

  if (!isAuthenticated) return null;

  if (loading && !order) {
    return (
      <div className="container-tight py-16">
        <div className="animate-pulse h-64 bg-gray-200 rounded-xl" />
      </div>
    );
  }

  if (error && !order) {
    return (
      <div className="container-tight py-16 text-center">
        <p className="text-gray-500">Order not found.</p>
        <Link to="/orders"><Button variant="primary" className="mt-4">Back to Orders</Button></Link>
      </div>
    );
  }

  return (
    <div className="container-tight py-6 sm:py-10">
      <div className="mb-6 flex items-center gap-4">
        <Link to="/orders" className="text-primary-600 hover:underline font-medium">← My Orders</Link>
      </div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Order #{order.id}</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <h2 className="font-semibold text-gray-900 mb-3">Items</h2>
          <ul className="space-y-3">
            {order.items?.map((item, i) => (
              <li key={i} className="flex justify-between text-sm">
                <span className="text-gray-700">{item.product?.name || 'Product'} × {item.quantity}</span>
                <span className="font-medium">{formatPrice((item.product?.price ?? 0) * item.quantity)}</span>
              </li>
            ))}
          </ul>
          <div className="border-t border-gray-200 mt-4 pt-4 flex justify-between font-semibold">
            <span>Total</span>
            <span>{formatPrice(order.total)}</span>
          </div>
        </Card>
        <Card>
          <p className="text-sm text-gray-500">Placed on</p>
          <p className="font-medium text-gray-900">{formatDate(order.createdAt)}</p>
          <p className="mt-3 text-sm text-gray-500">Status</p>
          <p className="font-medium capitalize text-gray-900">{order.status}</p>
        </Card>
      </div>
    </div>
  );
}
