import React from 'react';

export const Button = React.forwardRef(({ className = '', variant = 'default', ...props }, ref) => {
  const base = 'px-3 py-1 rounded bg-blue-500 text-white hover:bg-blue-600';
  const ghost = 'px-3 py-1 rounded text-blue-500 hover:bg-blue-100';
  const classes = variant === 'ghost' ? ghost : base;
  return (
    <button ref={ref} className={`${classes} ${className}`} {...props} />
  );
});
Button.displayName = 'Button';
