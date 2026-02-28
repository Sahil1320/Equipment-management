import React from 'react';

export const Select = React.forwardRef(({ className = '', children, ...props }, ref) => {
  return (
    <select
      ref={ref}
      className={`border rounded px-2 py-1 ${className}`}
      {...props}
    >
      {children}
    </select>
  );
});
Select.displayName = 'Select';
