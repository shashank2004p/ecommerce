/**
 * Product listing: filters (price, category, brand), sort, grid.
 */
import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import ProductCard from '../components/ProductCard';
import { CATEGORIES, SORT_OPTIONS } from '../utils/constants';

const BRANDS = ['Xiaomi', 'SanDisk', 'Boat', 'Ambrane', 'Portronics', 'Generic'];

export default function ProductListingPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category') || '';
  const [priceMin, setPriceMin] = useState('');
  const [priceMax, setPriceMax] = useState('');
  const [brand, setBrand] = useState(searchParams.get('brand') || '');
  const [sort, setSort] = useState(searchParams.get('sort') || 'newest');
  const [filtersOpen, setFiltersOpen] = useState(false);

  const params = useMemo(() => {
    const p = {};
    if (categoryParam) p.category = categoryParam;
    if (brand) p.brand = brand;
    if (priceMin !== '') p.minPrice = Number(priceMin);
    if (priceMax !== '') p.maxPrice = Number(priceMax);
    p.sort = sort;
    return p;
  }, [categoryParam, brand, priceMin, priceMax, sort]);

  const { products, loading, error } = useProducts(params);

  const applyFilters = () => {
    const next = new URLSearchParams(searchParams);
    if (brand) next.set('brand', brand);
    else next.delete('brand');
    if (sort) next.set('sort', sort);
    setSearchParams(next);
    setFiltersOpen(false);
  };

  const clearFilters = () => {
    setPriceMin('');
    setPriceMax('');
    setBrand('');
    setSort('newest');
    setSearchParams({});
    setFiltersOpen(false);
  };

  const currentCategory = CATEGORIES.find((c) => c.slug === categoryParam);

  return (
    <div className="container-tight py-6 sm:py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold text-gray-900">
          {currentCategory ? currentCategory.name : 'All Products'}
        </h1>
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="sm:hidden btn-primary py-2"
            onClick={() => setFiltersOpen((o) => !o)}
          >
            {filtersOpen ? 'Hide filters' : 'Filters'}
          </button>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex gap-8">
        <aside className={`w-64 flex-shrink-0 ${filtersOpen ? 'block' : 'hidden'} sm:block`}>
          <div className="sticky top-24 space-y-6 bg-white p-4 rounded-xl border border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-gray-900">Filters</h2>
              <button type="button" className="text-sm text-primary-600 hover:underline" onClick={clearFilters}>
                Clear
              </button>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <select
                value={categoryParam}
                onChange={(e) => setSearchParams(e.target.value ? { category: e.target.value } : {})}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
              >
                <option value="">All</option>
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.slug}>{c.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Brand</label>
              <select
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
              >
                <option value="">All</option>
                {BRANDS.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Price range</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  placeholder="Min"
                  value={priceMin}
                  onChange={(e) => setPriceMin(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                  min="0"
                />
                <input
                  type="number"
                  placeholder="Max"
                  value={priceMax}
                  onChange={(e) => setPriceMax(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                  min="0"
                />
              </div>
            </div>
            <button type="button" className="w-full btn-primary py-2" onClick={applyFilters}>
              Apply
            </button>
          </div>
        </aside>

        <div className="flex-1 min-w-0">
          {error && (
            <p className="text-amber-600 mb-4">Showing cached results. {error}</p>
          )}
          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="bg-white rounded-xl h-80 animate-pulse" />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-16 text-gray-500">
              <p>No products match your filters.</p>
              <button type="button" className="mt-4 text-primary-600 hover:underline" onClick={clearFilters}>
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
