/**
 * Product benefits strip: replacement, free delivery, warranty.
 * Shown above product description on PDP (icon circle + blue text, view-more arrow).
 */
const benefits = [
  {
    id: 'replacement',
    label: '10 days Service Centre Replacement',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
  },
  {
    id: 'delivery',
    label: 'Free Delivery',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1h-1m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
      </svg>
    ),
  },
  {
    id: 'warranty',
    label: '1 Year Warranty',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
];

export default function ProductBenefits({ showViewMore, onViewMore }) {
  return (
    <div className="flex flex-wrap items-center gap-4 sm:gap-6 py-4 border-b border-gray-200">
      <div className="flex flex-wrap items-center gap-4 sm:gap-8 flex-1">
        {benefits.map((b) => (
          <div key={b.id} className="flex items-center gap-3">
            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-amber-600">
              {b.icon}
            </div>
            <span className="text-sm font-medium text-blue-700 whitespace-pre-line leading-snug">
              {b.label}
            </span>
          </div>
        ))}
      </div>
      {showViewMore && (
        <button
          type="button"
          onClick={onViewMore}
          className="flex-shrink-0 w-10 h-10 rounded-lg border border-gray-300 bg-gray-50 flex items-center justify-center text-gray-600 hover:bg-gray-100 transition-colors"
          aria-label="View more"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      )}
    </div>
  );
}
