import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ErrorState = ({ onRetry, onGenerateNew }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center">
        <div className="w-16 h-16 bg-error/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <Icon name="AlertTriangle" size={32} className="text-error" />
        </div>
        
        <h2 className="text-2xl font-heading font-semibold text-foreground mb-4">
          Unable to Load Notes
        </h2>
        
        <p className="text-text-secondary mb-8 max-w-md mx-auto">
          We encountered an issue while loading your study notes. This might be due to a temporary connection problem or the notes may not have been generated yet.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            variant="default"
            iconName="RefreshCw"
            iconPosition="left"
            onClick={onRetry}
          >
            Try Again
          </Button>
          
          <Button
            variant="outline"
            iconName="Plus"
            iconPosition="left"
            onClick={onGenerateNew}
          >
            Generate New Notes
          </Button>
        </div>
        
        <div className="mt-12 p-6 bg-muted/30 rounded-lg border border-border text-left max-w-2xl mx-auto">
          <h3 className="font-heading font-medium text-foreground mb-3 flex items-center gap-2">
            <Icon name="HelpCircle" size={18} />
            Troubleshooting Tips
          </h3>
          <ul className="text-sm text-text-secondary space-y-2">
            <li className="flex items-start gap-2">
              <Icon name="Wifi" size={14} className="mt-0.5 flex-shrink-0" />
              Check your internet connection
            </li>
            <li className="flex items-start gap-2">
              <Icon name="RotateCcw" size={14} className="mt-0.5 flex-shrink-0" />
              Refresh the page and try again
            </li>
            <li className="flex items-start gap-2">
              <Icon name="Clock" size={14} className="mt-0.5 flex-shrink-0" />
              Wait a moment and retry if the service is busy
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ErrorState;