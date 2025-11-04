import React from 'react';

// Define the props interface for the Badge component
interface BadgeProps {
  children: React.ReactNode;  // The text inside the badge
  variant?: 'primary' | 'secondary' | 'accent' | 'success' | 'warning' | 'info';  // Badge color variants
  size?: 'sm' | 'md' | 'lg';  // Badge sizes
  rounded?: boolean;  // Fully rounded (pill shape) or slightly rounded
  className?: string;  // Additional custom classes
}

export default function Badge({
  children,
  variant = 'primary',  // Default to primary variant
  size = 'md',          // Default to medium size
  rounded = true,       // Default to fully rounded (pill shape)
  className = '',
}: BadgeProps) {
  
  // Base styles that all badges share
  const baseStyles = 'inline-flex items-center font-medium';
  
  // Variant styles - different badge colors
  const variantStyles = {
    primary: 'bg-primary text-secondary',
    secondary: 'bg-secondary text-gray-700',
    accent: 'bg-accent text-secondary',
    success: 'bg-green-100 text-green-800',
    warning: 'bg-yellow-100 text-yellow-800',
    info: 'bg-blue-100 text-blue-800',
  };
  
  // Size styles - different badge sizes
  const sizeStyles = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2 py-0.5 text-xs',
    lg: 'px-4 py-1.5 text-base',
  };
  
  // Border radius style
  const roundedStyle = rounded ? 'rounded-full' : 'rounded';
  
  // Combine all styles
  const badgeClasses = `
    ${baseStyles}
    ${variantStyles[variant]}
    ${sizeStyles[size]}
    ${roundedStyle}
    ${className}
  `.trim();

  return (
    <span className={badgeClasses}>
      {children}
    </span>
  );
}