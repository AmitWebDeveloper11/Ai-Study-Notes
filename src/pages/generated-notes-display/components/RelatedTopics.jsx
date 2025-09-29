import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RelatedTopics = ({ currentTopic, onTopicSelect }) => {
  const generateRelatedTopics = (topic) => {
    const topicLower = topic?.toLowerCase();
    
    if (topicLower?.includes('machine learning') || topicLower?.includes('ai')) {
      return [
        'Deep Learning Fundamentals',
        'Neural Networks Architecture',
        'Natural Language Processing',
        'Computer Vision Basics'
      ];
    } else if (topicLower?.includes('react') || topicLower?.includes('javascript')) {
      return [
        'React Hooks Advanced Patterns',
        'JavaScript ES6+ Features',
        'State Management with Redux',
        'React Performance Optimization'
      ];
    } else if (topicLower?.includes('python')) {
      return [
        'Python Data Structures',
        'Object-Oriented Programming in Python',
        'Python Libraries for Data Science',
        'Web Development with Django'
      ];
    } else {
      return [
        'Advanced Concepts in ' + topic,
        'Practical Applications of ' + topic,
        'Common Challenges in ' + topic,
        'Best Practices for ' + topic
      ];
    }
  };

  const relatedTopics = generateRelatedTopics(currentTopic);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-muted/30 rounded-lg border border-border p-6">
        <div className="flex items-center gap-2 mb-4">
          <Icon name="Lightbulb" size={20} className="text-accent" />
          <h3 className="text-lg font-heading font-medium text-foreground">
            Related Topics
          </h3>
        </div>
        
        <p className="text-text-secondary text-sm mb-4">
          Explore these related topics to deepen your understanding
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {relatedTopics?.map((topic, index) => (
            <Button
              key={index}
              variant="outline"
              onClick={() => onTopicSelect(topic)}
              className="justify-start h-auto p-4 text-left hover:bg-primary/5 hover:border-primary/20 transition-colors duration-200"
            >
              <div className="flex items-start gap-3">
                <Icon name="BookOpen" size={16} className="text-primary mt-0.5 flex-shrink-0" />
                <span className="text-sm font-medium text-foreground">{topic}</span>
              </div>
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RelatedTopics;