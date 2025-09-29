import React from 'react';

const LoadingSkeleton = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-card rounded-lg border border-border p-6 sm:p-8 shadow-sm">
        <div className="animate-pulse">
          {/* Title skeleton */}
          <div className="h-8 bg-muted rounded-md w-3/4 mb-6"></div>
          
          {/* Paragraph skeletons */}
          <div className="space-y-4 mb-8">
            <div className="h-4 bg-muted rounded w-full"></div>
            <div className="h-4 bg-muted rounded w-5/6"></div>
            <div className="h-4 bg-muted rounded w-4/5"></div>
          </div>
          
          {/* Subheading skeleton */}
          <div className="h-6 bg-muted rounded-md w-1/2 mb-4"></div>
          
          {/* List item skeletons */}
          <div className="space-y-3 mb-8">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-muted rounded-full"></div>
              <div className="h-4 bg-muted rounded w-3/4"></div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-muted rounded-full"></div>
              <div className="h-4 bg-muted rounded w-2/3"></div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-muted rounded-full"></div>
              <div className="h-4 bg-muted rounded w-4/5"></div>
            </div>
          </div>
          
          {/* Another section */}
          <div className="h-6 bg-muted rounded-md w-2/5 mb-4"></div>
          <div className="space-y-4">
            <div className="h-4 bg-muted rounded w-full"></div>
            <div className="h-4 bg-muted rounded w-3/4"></div>
            <div className="h-4 bg-muted rounded w-5/6"></div>
            <div className="h-4 bg-muted rounded w-2/3"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingSkeleton;