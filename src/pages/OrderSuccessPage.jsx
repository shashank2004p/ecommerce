/**
 * Order success: shown after guest (or any) checkout. No login required.
 */
import { Link, useNavigate, useLocation } from 'react-router-dom';
import Button from '../components/ui/Button';

export default function OrderSuccessPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { orderId, phone, total } = location.state || {};

  if (!orderId) {
    navigate('/', { replace: true });
    return null;
  }

  return (
    <div className="container-tight py-16 sm:py-24">
      <div className="max-w-lg mx-auto text-center">
        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-100 flex items-center justify-center">
          <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Order placed successfully</h1>
        <p className="text-gray-600 mb-6">
          Your order <span className="font-mono font-semibold text-gray-900">#{String(orderId).slice(-8).toUpperCase()}</span> has been confirmed.
          {phone && (
            <span className="block mt-2">We&apos;ll deliver to your address and contact you on {phone}.</span>
          )}
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/products">
            <Button variant="primary" className="w-full sm:w-auto px-6 py-3">Continue shopping</Button>
          </Link>
          <Link to="/">
            <Button variant="outline" className="w-full sm:w-auto px-6 py-3">Back to home</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
