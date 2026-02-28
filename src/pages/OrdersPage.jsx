/**
 * My Orders list. Protected: redirect to login if not authenticated.
 */
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useOrders } from '../hooks/useOrders';
import { formatPrice, formatDate } from '../utils/format';
import Card from '../components/ui/Card';

export default function OrdersPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, loading: authLoading } = useAuth();
  const { orders, loading } = useOrders();

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate('/login', { state: { from: location.pathname }, replace: true });
    }
  }, [isAuthenticated, authLoading, navigate, location.pathname]);

  if (authLoading) {
    return (
      <div className="container-tight py-16 flex justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-2 border-primary-500 border-t-transparent" />
      </div>
    );
  }

  if (!isAuthenticated) return null;

  const orderPlaced = location.state?.orderPlaced;

  return (
    <div className="container-tight py-6 sm:py-10">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">My Orders</h1>
      {orderPlaced && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-800 text-sm">
          Your order has been placed successfully.
        </div>
      )}
      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-24 bg-gray-200 rounded-xl animate-pulse" />
          ))}
        </div>
      ) : orders.length === 0 ? (
        <Card>
          <p className="text-gray-500 text-center py-8">You have no orders yet.</p>
          <Link to="/products" className="block text-center text-primary-600 font-medium hover:underline">
            Start shopping
          </Link>
        </Card>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <Link key={order.id} to={`/orders/${order.id}`}>
              <Card className="hover:border-primary-300 transition-colors">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="font-semibold text-gray-900">Order #{order.id}</p>
                    <p className="text-sm text-gray-500">{formatDate(order.createdAt)}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="capitalize text-sm font-medium text-gray-700">{order.status}</span>
                    <span className="font-bold text-gray-900">{formatPrice(order.total)}</span>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
