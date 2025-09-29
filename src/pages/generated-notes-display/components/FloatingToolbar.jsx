import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FloatingToolbar = ({ content, onCopy }) => {
  const [showCopySuccess, setShowCopySuccess] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard?.writeText(content);
      onCopy();
      setShowCopySuccess(true);
      setTimeout(() => setShowCopySuccess(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'AI Generated Study Notes',
          text: content?.substring(0, 100) + '...',
          url: window.location?.href
        });
      } catch (err) {
        console.error('Error sharing:', err);
      }
    } else {
      // Fallback to copy URL
      await navigator.clipboard?.writeText(window.location?.href);
      setShowCopySuccess(true);
      setTimeout(() => setShowCopySuccess(false), 2000);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <div className="flex flex-col gap-2">
        {showCopySuccess && (
          <div className="bg-success text-success-foreground px-4 py-2 rounded-lg shadow-lg text-sm font-medium animate-in slide-in-from-bottom-2 duration-200">
            <div className="flex items-center gap-2">
              <Icon name="Check" size={16} />
              <span>Copied to clipboard!</span>
            </div>
          </div>
        )}
        
        <div className="bg-card border border-border rounded-lg shadow-lg p-2 flex flex-col gap-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleCopy}
            className="hover:bg-muted"
            title="Copy to clipboard"
          >
            <Icon name="Copy" size={20} />
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={handleShare}
            className="hover:bg-muted"
            title="Share notes"
          >
            <Icon name="Share2" size={20} />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default FloatingToolbar;