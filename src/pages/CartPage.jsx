/**
 * Cart: Amazon-style layout – delivery estimate, product list with quantity controls, order summary, proceed to checkout.
 */
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice, getImageUrl } from '../utils/format';
import Button from '../components/ui/Button';

function getDeliveryDate(days = 3) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short', year: 'numeric' });
}

export default function CartPage() {
  const { items, updateQuantity, removeItem, subtotal } = useCart();

  if (items.length === 0) {
    return (
      <div className="container-tight py-16 sm:py-24 text-center">
        <div className="max-w-md mx-auto">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gray-100 flex items-center justify-center">
            <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h1>
          <p className="text-gray-500 mb-8">Add products from the store to get started. No account needed to checkout.</p>
          <Link to="/products">
            <Button variant="primary" className="px-6 py-3">Shop Products</Button>
          </Link>
        </div>
      </div>
    );
  }

  const deliveryDate = getDeliveryDate(3);
  const deliveryFee = 0;
  const orderTotal = subtotal + deliveryFee;

  return (
    <div className="container-tight py-6 sm:py-10">
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Shopping Cart</h1>
      <p className="text-gray-500 text-sm mb-6">
        Arriving by <span className="font-medium text-gray-700">{deliveryDate}</span>. FREE Delivery on all orders.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Product list */}
        <div className="lg:col-span-2 space-y-4">
          {items.map(({ product, quantity }) => {
            const unitPrice = product.salePrice ?? product.price;
            const lineTotal = unitPrice * quantity;
            return (
              <div
                key={product.id}
                className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col sm:flex-row gap-4 p-4 sm:p-5"
              >
                <Link to={`/products/${product.id}`} className="flex-shrink-0 w-full sm:w-36 h-36 rounded-lg bg-gray-100 overflow-hidden">
                  <img
                    src={getImageUrl(product.image) || product.image || 'https://placehold.co/200x200?text=Product'}
                    alt={product.name}
                    className="w-full h-full object-contain"
                  />
                </Link>
                <div className="flex-1 min-w-0 flex flex-col">
                  <Link to={`/products/${product.id}`} className="font-semibold text-gray-900 hover:text-primary-600 line-clamp-2">
                    {product.name}
                  </Link>
                  <p className="text-sm text-gray-500 mt-0.5">Ships from SP Sell</p>
                  <p className="text-lg font-bold text-gray-900 mt-2">{formatPrice(unitPrice)}</p>
                  <div className="mt-auto pt-4 flex flex-wrap items-center gap-3">
                    <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden bg-gray-50">
                      <button
                        type="button"
                        onClick={() => removeItem(product.id)}
                        className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 transition-colors"
                        aria-label="Remove"
                        title="Remove"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, quantity - 1)}
                        className="px-3 py-2 text-gray-600 hover:bg-gray-200 font-medium"
                        aria-label="Decrease"
                      >
                        −
                      </button>
                      <span className="px-4 py-2 min-w-[2.5rem] text-center font-medium">{quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, quantity + 1)}
                        className="px-3 py-2 text-gray-600 hover:bg-gray-200 font-medium"
                        aria-label="Increase"
                      >
                        +
                      </button>
                    </div>
                    <span className="text-sm text-gray-500">Subtotal: <span className="font-semibold text-gray-900">{formatPrice(lineTotal)}</span></span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Order summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 sticky top-24">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Items ({items.reduce((s, i) => s + i.quantity, 0)})</span>
                <span className="font-medium text-gray-900">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Delivery</span>
                <span className="font-medium text-green-600">FREE</span>
              </div>
            </div>
            <div className="border-t border-gray-200 mt-4 pt-4">
              <div className="flex justify-between font-semibold text-base text-gray-900">
                <span>Order Total</span>
                <span>{formatPrice(orderTotal)}</span>
              </div>
            </div>
            <Link to="/checkout" className="block mt-6">
              <Button variant="primary" className="w-full py-3 text-base font-semibold rounded-lg">
                Proceed to Checkout
              </Button>
            </Link>
            <p className="mt-4 text-xs text-gray-500">
              By proceeding, you agree to our Privacy Notice and Conditions of Use.
            </p>
            <Link to="/products" className="block mt-4 text-sm text-primary-600 hover:text-primary-700 font-medium">
              Continue shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
