import React from 'react';
import Icon from '../../../components/AppIcon';

const LoadingState = ({ message = "Generating your study notes..." }) => {
  return (
    <div className="w-full mt-8">
      <div className="bg-surface border border-border rounded-lg p-8">
        <div className="flex flex-col items-center justify-center text-center">
          <div className="relative mb-4">
            <div className="w-16 h-16 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center animate-pulse">
              <Icon name="Brain" size={32} color="white" />
            </div>
            <div className="absolute -top-1 -right-1 w-6 h-6 bg-accent rounded-full flex items-center justify-center animate-bounce">
              <Icon name="Sparkles" size={14} color="white" />
            </div>
          </div>
          
          <h3 className="text-lg font-semibold text-foreground mb-2">
            AI is Working on Your Notes
          </h3>
          <p className="text-text-secondary mb-4 max-w-md">
            {message}
          </p>
          
          <div className="flex items-center gap-2 text-sm text-text-secondary">
            <div className="flex gap-1">
              <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
              <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
              <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
            </div>
            <span>Processing your request</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingState;