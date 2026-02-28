/**
 * Product card for grid listing: image, title, price, discount, CTA.
 */
import { Link } from 'react-router-dom';
import { formatPrice, discountPercent, getImageUrl } from '../utils/format';
import Button from './ui/Button';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const price = product.salePrice ?? product.price;
  const hasDiscount = product.salePrice != null && product.salePrice < product.price;
  const discount = hasDiscount ? discountPercent(product.price, product.salePrice) : 0;

  const handleAddToCart = (e) => {
    e.preventDefault();
    addItem(product, 1);
  };

  return (
    <Link to={`/products/${product.id}`} className="group block">
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
        <div className="aspect-square bg-gray-100 relative overflow-hidden">
          <img
            src={getImageUrl(product.image) || 'https://placehold.co/400x400?text=Product'}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {discount > 0 && (
            <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded">
              {discount}% OFF
            </span>
          )}
          {!product.inStock && (
            <span className="absolute inset-0 bg-black/50 flex items-center justify-center text-white font-medium">
              Out of Stock
            </span>
          )}
        </div>
        <div className="p-4">
          <h3 className="font-semibold text-gray-900 line-clamp-2 min-h-[2.5rem] group-hover:text-primary-600">
            {product.name}
          </h3>
          <div className="mt-2 flex items-center gap-2 flex-wrap">
            <span className="text-lg font-bold text-gray-900">{formatPrice(price)}</span>
            {hasDiscount && (
              <span className="text-sm text-gray-500 line-through">{formatPrice(product.price)}</span>
            )}
          </div>
          {product.inStock && (
            <Button
              variant="primary"
              className="w-full mt-3"
              onClick={handleAddToCart}
            >
              Add to Cart
            </Button>
          )}
        </div>
      </div>
    </Link>
  );
}
