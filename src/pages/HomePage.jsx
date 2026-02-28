/**
 * Home: hero (hero product or generic), featured categories, best selling, offers, trust badges.
 */
import { Link } from 'react-router-dom';
import { useProducts, useHeroProduct } from '../hooks/useProducts';
import { formatPrice, getImageUrl } from '../utils/format';
import ProductCard from '../components/ProductCard';
import TrustBadges from '../components/TrustBadges';
import { CATEGORIES } from '../utils/constants';
import Button from '../components/ui/Button';

export default function HomePage() {
  const { products, loading } = useProducts({ sort: 'newest' });
  const { heroProduct, loading: heroLoading } = useHeroProduct();
  const featured = products.slice(0, 6);

  return (
    <div>
      {/* Hero: hero product or generic */}
      <section className="relative bg-gradient-to-br from-primary-600 to-primary-800 text-white overflow-hidden">
        <div className="container-tight py-12 sm:py-20">
          {!heroLoading && heroProduct ? (
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <div className="max-w-2xl">
                <span className="text-primary-200 text-sm font-medium uppercase tracking-wide">Hero Product</span>
                <h1 className="mt-1 text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                  {heroProduct.name}
                </h1>
                <p className="mt-4 text-primary-100 text-lg line-clamp-2">
                  {heroProduct.description?.split('\n')[0] || 'Samsung 20000mAh Power Bank – Fast Charging, 3-year warranty. 1 charging cable free.'}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <span className="text-2xl sm:text-3xl font-bold">{formatPrice(heroProduct.salePrice ?? heroProduct.price)}</span>
                  {heroProduct.discount > 0 && (
                    <span className="text-primary-200 line-through text-lg">{formatPrice(heroProduct.price)}</span>
                  )}
                  {heroProduct.discount > 0 && (
                    <span className="bg-white/20 text-white text-sm font-semibold px-2 py-0.5 rounded">{heroProduct.discount}% OFF</span>
                  )}
                </div>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link to={`/products/${heroProduct.id}`}>
                    <Button variant="primary" className="bg-white text-primary-600 hover:bg-primary-50 border-0 text-black">
                      Buy Now
                    </Button>
                  </Link>
                  <Link to="/products?category=powerbanks" className="border-2 border-white text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/10 transition-colors inline-flex items-center">
                    View All Powerbanks
                  </Link>
                </div>
              </div>
              <div className="flex-shrink-0 lg:max-w-md">
                <Link to={`/products/${heroProduct.id}`} className="block rounded-2xl overflow-hidden bg-white/10 shadow-xl hover:scale-[1.02] transition-transform">
                  <img
                    src={getImageUrl(heroProduct.image) || heroProduct.image}
                    alt={heroProduct.name}
                    className="w-full h-auto object-contain"
                  />
                </Link>
              </div>
            </div>
          ) : (
            <div className="max-w-2xl">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                Electronics for Everyone
              </h1>
              <p className="mt-4 text-primary-100 text-lg">
                Powerbanks, pendrives, headphones, and accessories at great prices. Fast delivery and easy returns.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link to="/products" className="bg-white text-primary-600 font-semibold px-6 py-3 rounded-lg hover:bg-primary-50 transition-colors">
                  Shop All
                </Link>
                <Link to="/products?category=powerbanks" className="border-2 border-white text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/10 transition-colors">
                  Powerbanks
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Trust badges */}
      <TrustBadges />

      {/* Categories */}
      <section className="py-10 sm:py-14">
        <div className="container-tight">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">Shop by Category</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                to={`/products?category=${cat.slug}`}
                className="bg-white rounded-xl border border-gray-200 p-6 text-center hover:border-primary-500 hover:shadow-md transition-all group"
              >
                <div className="w-12 h-12 mx-auto mb-3 rounded-lg bg-primary-100 text-primary-600 flex items-center justify-center group-hover:bg-primary-500 group-hover:text-white transition-colors">
                  <span className="text-xl font-bold">{cat.name.charAt(0)}</span>
                </div>
                <span className="font-medium text-gray-900 group-hover:text-primary-600">{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Best selling / Featured */}
      <section className="py-10 sm:py-14 bg-gray-50">
        <div className="container-tight">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">Best Selling</h2>
          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-white rounded-xl h-72 animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {featured.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
          <div className="mt-8 text-center">
            <Link to="/products" className="btn-primary inline-block">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Offers / Deals */}
      <section className="py-10 sm:py-14">
        <div className="container-tight">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">Offers & Deals</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            <Link to="/products?category=powerbanks" className="block rounded-xl overflow-hidden bg-gradient-to-r from-amber-500 to-orange-600 text-white p-8 hover:opacity-95 transition-opacity">
              <h3 className="text-xl font-bold">Power Banks</h3>
              <p className="mt-2 opacity-90">Up to 30% off on selected powerbanks</p>
              <span className="inline-block mt-4 font-semibold underline">Shop now →</span>
            </Link>
            <Link to="/products?category=headphones" className="block rounded-xl overflow-hidden bg-gradient-to-r from-primary-500 to-primary-700 text-white p-8 hover:opacity-95 transition-opacity">
              <h3 className="text-xl font-bold">Headphones</h3>
              <p className="mt-2 opacity-90">Best prices on wireless & wired</p>
              <span className="inline-block mt-4 font-semibold underline">Shop now →</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
