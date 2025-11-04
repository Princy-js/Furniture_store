"use client"
import React from 'react';

// Define the props interface for the Button component
interface ButtonProps {
  children: React.ReactNode;  // The text or content inside the button
  onClick?: () => void;        // Optional click handler function
  variant?: 'primary' | 'secondary' | 'outline';  // Button style variants
  size?: 'sm' | 'md' | 'lg';  // Button sizes
  fullWidth?: boolean;         // Make button full width
  disabled?: boolean;          // Disable the button
  className?: string;          // Additional custom classes
}

export default function Button({
  children,
  onClick,
  variant = 'primary',  // Default to primary variant
  size = 'md',          // Default to medium size
  fullWidth = false,
  disabled = false,
  className = '',
}: ButtonProps) {
  
  // Base styles that all buttons share
  const baseStyles = 'font-semibold rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed';
  
  // Variant styles - different button appearances
  const variantStyles = {
    primary: 'bg-secondary text-primary hover:bg-secondary-dark',
    secondary: 'bg-primary text-secondary hover:bg-primary-light',
    outline: 'bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-white',
  };
  
  // Size styles - different button sizes
  const sizeStyles = {
    sm: 'px-2 py-3 text-base',
    md: 'px-2 py-3 text-base',
    lg: 'px-3 py-3 text-lg',
  };
  
  // Width style
  const widthStyle = fullWidth ? 'w-full' : '';
  
  // Combine all styles
  const buttonClasses = `
    ${baseStyles}
    ${variantStyles[variant]}
    ${sizeStyles[size]}
    ${widthStyle}
    ${className}
  `.trim();

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={buttonClasses}
    >
      {children}
    </button>
  );
}