// components/ui/LoadingSpinner.tsx

/**
 * PURPOSE: Reusable loading spinner component
 * USED IN: Pages, sections, anywhere you need loading state
 */

interface LoadingSpinnerProps {
  message?: string;
  size?: 'sm' | 'md' | 'lg';
  fullScreen?: boolean;
}

export default function LoadingSpinner({ 
  message = 'Loading...', 
  size = 'md',
  fullScreen = false 
}: LoadingSpinnerProps) {
  
  // Size variants
  const sizeClasses = {
    sm: 'h-6 w-6',
    md: 'h-12 w-12',
    lg: 'h-16 w-16'
  };

  const content = (
    <div className="text-center">
      <div 
        className={`animate-spin rounded-full border-b-2 border-gray-900 mx-auto mb-4 ${sizeClasses[size]}`}
      />
      <p className="text-gray-600">{message}</p>
    </div>
  );

  // Full screen version
  if (fullScreen) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        {content}
      </div>
    );
  }

  // Inline version
  return <div className="py-12 flex items-center justify-center">{content}</div>;
}