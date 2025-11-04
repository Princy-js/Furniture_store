import React from 'react';
import { LucideIcon } from 'lucide-react';

// Define the props interface for the Icon component
interface IconProps {
  icon: LucideIcon;  // The icon component from lucide-react
  size?: 'sm' | 'md' | 'lg' | 'xl';  // Icon sizes
  className?: string;  // Additional custom classes
}

export default function Icon({
  icon: IconComponent,  // Rename to IconComponent for clarity
  size = 'md',          // Default to medium size
  className = '',
}: IconProps) {
  
  // Size mappings to pixel values
  const sizeMap = {
    sm: 16,   // Small - 16px
    md: 24,   // Medium - 24px
    lg: 32,   // Large - 32px
    xl: 48,   // Extra Large - 48px
  };
  
  return (
    <IconComponent 
      size={sizeMap[size]} 
      className={className}
    />
  );
}