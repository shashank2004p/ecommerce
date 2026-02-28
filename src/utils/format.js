/**
 * Formatting helpers for currency, dates, etc.
 */

const apiBase = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';
const assetOrigin = apiBase.replace(/\/api\/?$/, '');

/** Resolve product image URL: backend serves /asset at same origin as API. */
export function getImageUrl(src) {
  if (!src) return null;
  if (src.startsWith('http://') || src.startsWith('https://')) return src;
  const path = src.startsWith('/') ? src : `/${src}`;
  return `${assetOrigin}${path}`;
}

export function formatPrice(amount, currency = 'INR') {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
    minimumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(dateStr) {
  if (!dateStr) return '—';
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(dateStr));
}

export function formatDateTime(dateStr) {
  if (!dateStr) return '—';
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(dateStr));
}

export function discountPercent(original, discounted) {
  if (original <= 0) return 0;
  return Math.round(((original - discounted) / original) * 100);
}
