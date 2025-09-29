import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const NotesDisplay = ({ notes, topic, language, onClear }) => {
  const [copySuccess, setCopySuccess] = useState(false);

  const handleCopyToClipboard = async () => {
    try {
      await navigator.clipboard?.writeText(notes);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const handleViewFullNotes = () => {
    // Store notes in localStorage for the display page
    localStorage.setItem('generatedNotes', JSON.stringify({
      content: notes,
      topic: topic,
      language: language,
      generatedAt: new Date()?.toISOString()
    }));
    
    // Navigate to the display page
    window.location.href = '/generated-notes-display';
  };

  if (!notes) return null;

  // Determine text direction based on language
  const isRTL = language === 'ar' || language === 'he';
  const textDirection = isRTL ? 'rtl' : 'ltr';

  return (
    <div className="w-full mt-8">
      {/* Action Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 p-4 bg-surface rounded-lg border border-border">
        <div className="flex items-center gap-2">
          <Icon name="FileText" size={20} className="text-primary" />
          <span className="font-medium text-foreground">Generated Notes</span>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleCopyToClipboard}
            iconName={copySuccess ? "Check" : "Copy"}
            iconPosition="left"
            className="text-sm"
          >
            {copySuccess ? 'Copied!' : 'Copy'}
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={handleViewFullNotes}
            iconName="ExternalLink"
            iconPosition="left"
            className="text-sm"
          >
            View Full
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClear}
            iconName="RotateCcw"
            iconPosition="left"
            className="text-sm text-text-secondary hover:text-foreground"
          >
            Clear
          </Button>
        </div>
      </div>
      {/* Notes Preview */}
      <div 
        className="bg-card border border-border rounded-lg p-6 shadow-sm"
        dir={textDirection}
      >
        <div className="mb-4 pb-4 border-b border-border">
          <h3 className="text-lg font-semibold text-foreground mb-1">
            Study Notes: {topic}
          </h3>
          <p className="text-sm text-text-secondary">
            Generated on {new Date()?.toLocaleDateString()} • Language: {language?.toUpperCase()}
          </p>
        </div>
        
        <div className="prose prose-sm max-w-none">
          <div 
            className="text-foreground leading-relaxed whitespace-pre-wrap"
            style={{ 
              fontFamily: isRTL ? 'Arial, sans-serif' : 'inherit',
              lineHeight: '1.7'
            }}
          >
            {notes?.substring(0, 500)}
            {notes?.length > 500 && (
              <span className="text-text-secondary">
                ... ({notes?.length - 500} more characters)
              </span>
            )}
          </div>
        </div>

        {notes?.length > 500 && (
          <div className="mt-4 pt-4 border-t border-border">
            <Button
              variant="outline"
              onClick={handleViewFullNotes}
              iconName="ArrowRight"
              iconPosition="right"
              className="text-sm"
            >
              Read Complete Notes
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default NotesDisplay;