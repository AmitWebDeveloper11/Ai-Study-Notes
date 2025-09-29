import React from 'react';
import Icon from '../../../components/AppIcon';

const WelcomeSection = () => {
  return (
    <div className="text-center mb-8">
      <div className="flex justify-center mb-4">
        <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center shadow-lg">
          <Icon name="GraduationCap" size={32} color="white" strokeWidth={2} />
        </div>
      </div>
      
      <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
        AI Study Notes Generator
      </h1>
      <p className="text-lg text-text-secondary mb-2 max-w-2xl mx-auto">
        Transform any topic into comprehensive study notes instantly using advanced AI technology
      </p>
      <p className="text-sm text-text-secondary max-w-xl mx-auto">
        Perfect for students, professionals, and lifelong learners. Generate structured notes in your preferred language within seconds.
      </p>
      
      {/* Feature highlights */}
      <div className="flex flex-wrap justify-center gap-4 mt-6">
        <div className="flex items-center gap-2 text-sm text-text-secondary bg-surface px-3 py-2 rounded-full">
          <Icon name="Zap" size={16} className="text-accent" />
          <span>Instant Generation</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-text-secondary bg-surface px-3 py-2 rounded-full">
          <Icon name="Globe" size={16} className="text-secondary" />
          <span>15+ Languages</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-text-secondary bg-surface px-3 py-2 rounded-full">
          <Icon name="BookOpen" size={16} className="text-primary" />
          <span>Structured Format</span>
        </div>
      </div>
    </div>
  );
};

export default WelcomeSection;