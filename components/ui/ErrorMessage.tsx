// components/ui/ErrorMessage.tsx

/**
 * PURPOSE: Reusable error message component
 * USED IN: Pages, sections, anywhere you need error state
 */

interface ErrorMessageProps {
  title?: string;
  message: string;
  onRetry?: () => void;
  onGoHome?: () => void;
  fullScreen?: boolean;
}

export default function ErrorMessage({ 
  title = 'Something went wrong',
  message,
  onRetry,
  onGoHome,
  fullScreen = false
}: ErrorMessageProps) {
  
  const content = (
    <div className="text-center max-w-md mx-auto px-4">
      {/* Error Icon */}
      <div className="mb-4">
        <svg 
          className="w-16 h-16 text-red-500 mx-auto" 
          fill="none" 
          viewBox="0 0 24 24" 
          stroke="currentColor"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" 
          />
        </svg>
      </div>

      {/* Title */}
      <h2 className="text-2xl font-semibold text-gray-900 mb-2">
        {title}
      </h2>

      {/* Error Message */}
      <p className="text-gray-600 mb-6">
        {message}
      </p>

      {/* Action Buttons */}
      <div className="flex gap-3 justify-center">
        {onRetry && (
          <button
            onClick={onRetry}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Try Again
          </button>
        )}
        {onGoHome && (
          <button
            onClick={onGoHome}
            className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
          >
            Go Home
          </button>
        )}
      </div>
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

  // Inline version (for sections)
  return <div className="py-12">{content}</div>;
}