import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const ErrorMessage = ({ message, onRetry, onDismiss }) => {
  if (!message) return null;

  return (
    <div className="w-full mt-6">
      <div className="bg-error/10 border border-error/20 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 mt-0.5">
            <Icon name="AlertCircle" size={20} className="text-error" />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-sm font-medium text-error mb-1">
              Generation Failed
            </h4>
            <p className="text-sm text-error/80">
              {message}
            </p>
          </div>
          <div className="flex items-center gap-2 ml-3">
            {onRetry && (
              <Button
                variant="outline"
                size="sm"
                onClick={onRetry}
                iconName="RefreshCw"
                iconPosition="left"
                className="text-error border-error/30 hover:bg-error/10"
              >
                Retry
              </Button>
            )}
            {onDismiss && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onDismiss}
                iconName="X"
                className="text-error/60 hover:text-error hover:bg-error/10"
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ErrorMessage;