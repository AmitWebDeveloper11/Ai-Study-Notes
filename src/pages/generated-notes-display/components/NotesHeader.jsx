import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const NotesHeader = ({ topic, language, onGenerateNew }) => {
  return (
    <div className="bg-gradient-to-r from-primary/5 to-secondary/5 border-b border-border">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex-1">
            <h1 className="text-2xl sm:text-3xl font-heading font-semibold text-foreground mb-2">
              {topic}
            </h1>
            <div className="flex items-center gap-2 text-sm text-text-secondary">
              <Icon name="Globe" size={16} />
              <span>Generated in {language}</span>
              <span className="text-muted-foreground">•</span>
              <span>August 26, 2025</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              iconName="RotateCcw"
              iconPosition="left"
              onClick={onGenerateNew}
              className="whitespace-nowrap"
            >
              Generate New
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotesHeader;