import React from 'react';
import Input from '../../../components/ui/Input';
import Icon from '../../../components/AppIcon';

const TopicInput = ({ value, onChange, disabled, error }) => {
  return (
    <div className="w-full">
      <div className="relative">
        <Input
          label="Study Topic"
          type="text"
          placeholder="Enter your study topic (e.g., Photosynthesis, World War II, Machine Learning)..."
          value={value}
          onChange={onChange}
          disabled={disabled}
          error={error}
          className="pr-12"
        />
        <div className="absolute right-3 top-9 text-text-secondary">
          <Icon name="BookOpen" size={20} />
        </div>
      </div>
      <p className="text-sm text-text-secondary mt-2">
        Be specific for better results. Include subtopics or focus areas if needed.
      </p>
    </div>
  );
};

export default TopicInput;