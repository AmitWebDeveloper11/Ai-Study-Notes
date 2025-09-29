import React from 'react';

const NotesContent = ({ content, language, isRTL }) => {
  const formatContent = (text) => {
    return text?.split('\n')?.map((line, index) => {
      // Handle main headings (##)
      if (line?.startsWith('## ')) {
        return (
          <h2 key={index} className="text-xl font-heading font-semibold text-foreground mt-8 mb-4 first:mt-0">
            {line?.replace('## ', '')}
          </h2>
        );
      }
      
      // Handle subheadings (###)
      if (line?.startsWith('### ')) {
        return (
          <h3 key={index} className="text-lg font-heading font-medium text-foreground mt-6 mb-3">
            {line?.replace('### ', '')}
          </h3>
        );
      }
      
      // Handle bullet points
      if (line?.startsWith('• ') || line?.startsWith('- ')) {
        return (
          <li key={index} className="text-text-primary leading-relaxed mb-2 ml-4">
            {line?.replace(/^[•-] /, '')}
          </li>
        );
      }
      
      // Handle numbered lists
      if (/^\d+\. /?.test(line)) {
        return (
          <li key={index} className="text-text-primary leading-relaxed mb-2 ml-4 list-decimal">
            {line?.replace(/^\d+\. /, '')}
          </li>
        );
      }
      
      // Handle empty lines
      if (line?.trim() === '') {
        return <div key={index} className="h-4" />;
      }
      
      // Handle regular paragraphs
      return (
        <p key={index} className="text-text-primary leading-relaxed mb-4">
          {line}
        </p>
      );
    });
  };

  return (
    <div className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 ${isRTL ? 'text-right' : 'text-left'}`}>
      <div className="bg-card rounded-lg border border-border p-6 sm:p-8 shadow-sm">
        <div className={`prose prose-lg max-w-none ${isRTL ? 'prose-rtl' : ''}`}>
          <div className={isRTL ? 'direction-rtl' : 'direction-ltr'}>
            {formatContent(content)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotesContent;