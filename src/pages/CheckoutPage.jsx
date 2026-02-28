/**
 * Checkout: Guest-first. Collect address, create order, pay via Razorpay (online only).
 */
import { useState, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { formatPrice, getImageUrl } from '../utils/format';
import Button from '../components/ui/Button';
import { ordersApi } from '../services/api';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { items, subtotal, clearCart } = useCart();
  const { isAuthenticated } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    pincode: '',
  });
  const currentOrderIdRef = useRef(null);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  };

  const openRazorpay = (paymentPayload, orderId) => {
    if (!window.Razorpay) {
      setError('Payment gateway failed to load. Please refresh and try again.');
      setLoading(false);
      return;
    }
    const { keyId, razorpayOrderId, amount } = paymentPayload;
    const options = {
      key: keyId,
      amount,
      currency: 'INR',
      name: 'SP Sell',
      description: 'Order payment',
      order_id: razorpayOrderId,
      prefill: {
        name: form.fullName.trim(),
        contact: form.phone.trim(),
      },
      theme: { color: '#2563eb' },
      handler: async (response) => {
        try {
          await ordersApi.verifyPayment(orderId, {
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
          });
          currentOrderIdRef.current = null;
          clearCart();
          if (isAuthenticated) {
            navigate('/orders', { state: { orderPlaced: true } });
          } else {
            navigate('/order-success', {
              state: { orderId, phone: form.phone.trim(), total: subtotal },
            });
          }
        } catch (err) {
          const msg = err.response?.data?.message || err.message || 'Payment verification failed. Contact support with your order ID.';
          setError(msg);
          setLoading(false);
        }
      },
      modal: {
        ondismiss: () => {
          setLoading(false);
        },
      },
    };
    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (items.length === 0) {
      setError('Your cart is empty.');
      return;
    }
    const { fullName, phone, addressLine1, addressLine2, city, state, pincode } = form;
    if (!fullName?.trim() || !phone?.trim() || !addressLine1?.trim() || !city?.trim() || !pincode?.trim()) {
      setError('Please fill all required fields (name, mobile, address, city, pincode).');
      return;
    }
    if (phone.replace(/\D/g, '').length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setLoading(true);
    try {
      const createRes = await ordersApi.create({
        address: { fullName, phone, addressLine1, addressLine2, city, state, pincode },
        items: items.map(({ product, quantity }) => ({ productId: product.id, quantity })),
        total: subtotal,
      });
      const order = createRes.data?.data ?? createRes.data;
      const orderId = order?.id;
      if (!orderId) {
        setError('Could not create order. Please try again.');
        setLoading(false);
        return;
      }
      currentOrderIdRef.current = orderId;
      const paymentRes = await ordersApi.createPayment(orderId);
      const paymentData = paymentRes.data?.data ?? paymentRes.data;
      openRazorpay(paymentData, orderId);
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Something went wrong. Please try again.';
      setError(msg);
      setLoading(false);
    }
  };

  if (items.length === 0 && !loading) {
    return (
      <div className="container-tight py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Nothing to checkout</h1>
        <p className="text-gray-500 mb-6">Add items to your cart first.</p>
        <Link to="/products">
          <Button variant="primary">Shop Products</Button>
        </Link>
      </div>
    );
  }

  const orderTotal = subtotal;

  return (
    <div className="container-tight py-6 sm:py-10">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Review your order</h1>
        <p className="mt-1 text-gray-600">Enter delivery details. You will pay securely online (Card, UPI, Net Banking) via Razorpay.</p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Delivery Address</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Full name *</label>
                <input
                  type="text"
                  name="fullName"
                  value={form.fullName}
                  onChange={handleChange}
                  required
                  className="input-field"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Mobile number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  required
                  maxLength={10}
                  className="input-field"
                  placeholder="10-digit mobile"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Address line 1 *</label>
                <input
                  type="text"
                  name="addressLine1"
                  value={form.addressLine1}
                  onChange={handleChange}
                  required
                  className="input-field"
                  placeholder="House no, building, street"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Address line 2 (optional)</label>
                <input
                  type="text"
                  name="addressLine2"
                  value={form.addressLine2}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="Area, landmark"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">City *</label>
                <input
                  type="text"
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  required
                  className="input-field"
                  placeholder="City"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">State (optional)</label>
                <input
                  type="text"
                  name="state"
                  value={form.state}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="State"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Pincode *</label>
                <input
                  type="text"
                  name="pincode"
                  value={form.pincode}
                  onChange={handleChange}
                  required
                  maxLength={6}
                  className="input-field"
                  placeholder="6-digit pincode"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Payment</h2>
            <p className="text-gray-600 text-sm">Online payment only. You will be taken to Razorpay to pay securely with Card, UPI, or Net Banking. Cash on delivery is not available.</p>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 sticky top-24">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h2>
            <ul className="space-y-3 mb-4 max-h-64 overflow-y-auto">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="flex gap-3">
                  <div className="w-14 h-14 flex-shrink-0 rounded-lg bg-gray-100 overflow-hidden">
                    <img
                      src={getImageUrl(product.image) || product.image || 'https://placehold.co/100?text=Product'}
                      alt=""
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-gray-900 line-clamp-2">{product.name}</p>
                    <p className="text-sm text-gray-500">Qty: {quantity} × {formatPrice(product.salePrice ?? product.price)}</p>
                  </div>
                  <span className="text-sm font-semibold text-gray-900 flex-shrink-0">
                    {formatPrice((product.salePrice ?? product.price) * quantity)}
                  </span>
                </li>
              ))}
            </ul>
            <div className="border-t border-gray-200 pt-4 space-y-2 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Items</span>
                <span className="font-medium text-gray-900">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Delivery</span>
                <span className="font-medium text-green-600">FREE</span>
              </div>
            </div>
            <div className="border-t border-gray-200 mt-4 pt-4 flex justify-between font-semibold text-base text-gray-900">
              <span>Order Total</span>
              <span>{formatPrice(orderTotal)}</span>
            </div>
            {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
            <Button type="submit" variant="primary" className="w-full py-3 text-base font-semibold rounded-lg mt-6" loading={loading}>
              Proceed to pay
            </Button>
            <p className="mt-4 text-xs text-gray-500">
              By placing your order, you agree to our Privacy Notice and Conditions of Use.
            </p>
            <Link to="/cart" className="block mt-4 text-sm text-primary-600 hover:text-primary-700 font-medium">
              Back to cart
            </Link>
          </div>
        </div>
      </form>
    </div>
  );
}
