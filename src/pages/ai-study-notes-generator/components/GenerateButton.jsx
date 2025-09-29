import React from 'react';
import Button from '../../../components/ui/Button';

const GenerateButton = ({ onClick, loading, disabled }) => {
  return (
    <div className="w-full">
      <Button
        variant="default"
        size="lg"
        fullWidth
        loading={loading}
        disabled={disabled}
        onClick={onClick}
        iconName={loading ? undefined : "Sparkles"}
        iconPosition="left"
        className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-semibold py-4 text-lg shadow-lg hover:shadow-xl transition-all duration-200"
      >
        {loading ? 'Generating Your Notes...' : 'Generate Study Notes'}
      </Button>
      <p className="text-center text-sm text-text-secondary mt-3">
        AI-powered notes generation typically takes 10-30 seconds
      </p>
    </div>
  );
};

export default GenerateButton;