import React from 'react';

/**
 * Reusable Card component following design system.
 * Props:
 *   - bg: Tailwind background class (default: 'bg-gray-800')
 *   - children: content
 *   - className: additional classes
 */
export default function Card({ bg = 'bg-gray-800', children, className = '' }) {
  return (
    <div className={`rounded-sm border border-navy/10 ${bg} ${className}`}>${'\n'}      {children}${'\n'}    </div>
  );
}
