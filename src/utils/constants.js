/**
 * App-wide constants: categories, sort options, etc.
 */

export const CATEGORIES = [
  { id: 'powerbanks', name: 'Powerbanks', slug: 'powerbanks' },
  { id: 'pendrives', name: 'Pendrives', slug: 'pendrives' },
  { id: 'headphones', name: 'Headphones', slug: 'headphones' },
  { id: 'mobile-accessories', name: 'Mobile Accessories', slug: 'mobile-accessories' },
  { id: 'computer-accessories', name: 'Computer Accessories', slug: 'computer-accessories' },
];

export const SORT_OPTIONS = [
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'newest', label: 'Newest First' },
];

export const TRUST_BADGES = [
  { id: 'delivery', label: 'Free Delivery', desc: 'On all orders' },
  { id: 'fast', label: 'Fast Delivery', desc: '3-day delivery available' },
  { id: 'return', label: '7-Day Return', desc: 'Easy returns' },
  { id: 'warranty', label: '3-Year Warranty', desc: 'On selected products' },
  { id: 'payment', label: 'Secure Payment', desc: '100% secure' },
];
