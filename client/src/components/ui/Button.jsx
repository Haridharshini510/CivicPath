import React from 'react';

/**
 * Reusable Button component adhering to the design system.
 * Props:
 *   - variant: 'primary' | 'secondary' (default: 'primary')
 *   - size: 'sm' | 'md' | 'lg' (default: 'md')
 *   - children: ReactNode
 *   - onClick: handler
 *   - className: additional Tailwind classes
 */
export default function Button({ variant = 'primary', size = 'md', children, onClick, className = '' }) {
  const base = 'inline-flex items-center justify-center rounded-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron transition-colors duration-200';
  const variants = {
    primary: 'bg-saffron text-white hover:bg-saffron/90 focus-visible:ring-saffron',
    secondary: 'bg-gray-800 text-white hover:bg-gray-700 focus-visible:ring-saffron',
  };
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-5 py-3 text-lg',
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </button>
  );
}
