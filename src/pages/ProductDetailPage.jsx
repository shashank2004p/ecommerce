/**
 * Product detail: gallery, title, price, discount, stock, add to cart, buy now, description, specs.
 */
import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProduct } from '../hooks/useProducts';
import { useCart } from '../context/CartContext';
import { formatPrice, discountPercent, getImageUrl } from '../utils/format';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import ProductBenefits from '../components/ProductBenefits';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { product, loading, error } = useProduct(id);
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  if (loading) {
    return (
      <div className="container-tight py-8">
        <div className="animate-pulse h-96 bg-gray-200 rounded-xl" />
      </div>
    );
  }

  if (error && !product) {
    return (
      <div className="container-tight py-16 text-center">
        <p className="text-gray-500">Product not found.</p>
        <Button variant="primary" className="mt-4" onClick={() => navigate('/products')}>
          Back to products
        </Button>
      </div>
    );
  }

  const price = product.salePrice ?? product.price;
  const hasDiscount = product.salePrice != null && product.salePrice < product.price;
  const discount = hasDiscount ? discountPercent(product.price, product.salePrice) : 0;
  const rawImages = product.images?.length > 0 ? product.images : (product.image ? [product.image] : []);
  const images = rawImages.length > 0
    ? rawImages.map((src) => getImageUrl(src) || 'https://placehold.co/600x600?text=Product')
    : ['https://placehold.co/600x600?text=Product'];

  const handleAddToCart = () => addItem(product, quantity);
  const handleBuyNow = () => {
    addItem(product, quantity);
    navigate('/cart');
  };

  const specs = product.specifications || [
    { label: 'Category', value: product.category || '—' },
    { label: 'Brand', value: product.brand || '—' },
    { label: 'Warranty', value: product.warranty || '—' },
  ];

  return (
    <div className="container-tight py-6 sm:py-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        <div className="space-y-4">
          <div className="aspect-square rounded-xl bg-gray-100 overflow-hidden">
            <img src={images[selectedImage]} alt={product.name} className="w-full h-full object-cover" />
          </div>
          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-2">
              {images.map((img, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setSelectedImage(i)}
                  className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 ${selectedImage === i ? 'border-primary-500' : 'border-gray-200'}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">{product.name}</h1>
          <div className="mt-4 flex items-center gap-3 flex-wrap">
            <span className="text-2xl font-bold text-gray-900">{formatPrice(price)}</span>
            {hasDiscount && (
              <>
                <span className="text-lg text-gray-500 line-through">{formatPrice(product.price)}</span>
                <span className="bg-red-100 text-red-700 text-sm font-semibold px-2 py-0.5 rounded">{discount}% OFF</span>
              </>
            )}
          </div>
          <p className={`mt-2 text-sm font-medium ${product.inStock !== false ? 'text-green-600' : 'text-red-600'}`}>
            {product.inStock !== false ? 'In Stock' : 'Out of Stock'}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {product.inStock !== false && (
              <>
                <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden bg-gray-50">
                  <button type="button" onClick={() => setQuantity((q) => Math.max(1, q - 1))} className="px-4 py-2.5 bg-gray-100 hover:bg-gray-200 font-medium">−</button>
                  <span className="px-5 py-2.5 min-w-[3rem] text-center font-medium">{quantity}</span>
                  <button type="button" onClick={() => setQuantity((q) => q + 1)} className="px-4 py-2.5 bg-gray-100 hover:bg-gray-200 font-medium">+</button>
                </div>
                <Button variant="primary" onClick={handleBuyNow} className="px-6 py-2.5 font-semibold">
                  Buy Now
                </Button>
                <Button variant="outline" onClick={handleAddToCart} className="px-6 py-2.5">
                  Add to Cart
                </Button>
              </>
            )}
          </div>
          <p className="mt-3 text-sm text-gray-500">No login required. Pay securely online at checkout (Card, UPI, Net Banking).</p>

          <div className="mt-6">
            <ProductBenefits showViewMore />
          </div>

          {product.description && (
            <div className="mt-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-2">Description</h2>
              <p className="text-gray-600 whitespace-pre-line">{product.description}</p>
            </div>
          )}
          <div className="mt-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-3">Specifications</h2>
            <Card padding={false}>
              <table className="w-full text-sm">
                <tbody>
                  {specs.map((spec, i) => (
                    <tr key={i} className={i % 2 === 0 ? 'bg-gray-50' : ''}>
                      <td className="py-3 px-4 font-medium text-gray-700 w-1/3">{spec.label}</td>
                      <td className="py-3 px-4 text-gray-900">{spec.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
