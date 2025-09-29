import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import NotesHeader from './components/NotesHeader';
import NotesContent from './components/NotesContent';
import FloatingToolbar from './components/FloatingToolbar';
import RelatedTopics from './components/RelatedTopics';
import LoadingSkeleton from './components/LoadingSkeleton';
import ErrorState from './components/ErrorState';
import Button from '../../components/ui/Button';


const GeneratedNotesDisplay = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState('English');
  
  // Mock generated notes data
  const [notesData, setNotesData] = useState({
    topic: "Machine Learning Fundamentals",
    language: "English",
    content: `## Introduction to Machine Learning

Machine Learning (ML) is a subset of artificial intelligence that enables computers to learn and make decisions from data without being explicitly programmed for every task.

### Key Concepts

• **Supervised Learning**: Learning with labeled training data to make predictions
• **Unsupervised Learning**: Finding patterns in data without labeled examples  
• **Reinforcement Learning**: Learning through interaction with an environment using rewards and penalties

### Types of Machine Learning Algorithms

1. **Linear Regression**: Predicts continuous values by finding the best line through data points
2. **Decision Trees**: Makes decisions by splitting data based on feature values
3. **Neural Networks**: Mimics brain structure with interconnected nodes for complex pattern recognition
4. **Support Vector Machines**: Finds optimal boundaries to separate different classes of data

### Applications in Real World

Machine learning powers many technologies we use daily:

• **Recommendation Systems**: Netflix, Spotify, and Amazon use ML to suggest content
• **Image Recognition**: Photo tagging on social media and medical diagnosis
• **Natural Language Processing**: Voice assistants like Siri and Alexa
• **Autonomous Vehicles**: Self-driving cars use ML for navigation and obstacle detection

### Getting Started with Machine Learning

To begin your ML journey, focus on these foundational areas:

1. **Mathematics Foundation**: Statistics, linear algebra, and calculus
2. **Programming Skills**: Python or R programming languages
3. **Data Manipulation**: Learn pandas, NumPy for data preprocessing
4. **Visualization**: Use matplotlib, seaborn to understand data patterns

### Common Challenges

• **Overfitting**: When models memorize training data but fail on new data
• **Data Quality**: Poor or biased data leads to unreliable models
• **Feature Selection**: Choosing the right input variables for your model
• **Interpretability**: Understanding why a model makes specific predictions

### Best Practices

Always start with simple models before moving to complex ones. Clean and understand your data thoroughly. Validate your models on unseen data to ensure they generalize well.`
  });

  const isRTL = ['Arabic', 'Hebrew', 'Persian', 'Urdu']?.includes(currentLanguage);

  // Load language preference and simulate data loading
  useEffect(() => {
    const savedLanguage = localStorage.getItem('preferredLanguage');
    if (savedLanguage) {
      setCurrentLanguage(savedLanguage);
    }

    // Simulate loading delay
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const handleGenerateNew = () => {
    navigate('/ai-study-notes-generator');
  };

  const handleCopy = () => {
    console.log('Notes copied to clipboard');
  };

  const handleTopicSelect = (topic) => {
    setIsLoading(true);
    setHasError(false);
    
    // Simulate generating new notes for selected topic
    setTimeout(() => {
      setNotesData(prev => ({
        ...prev,
        topic: topic,
        content: `## ${topic}

This is a comprehensive study guide covering the essential concepts and practical applications of ${topic}.

### Overview

${topic} represents a crucial area of study that combines theoretical knowledge with practical implementation skills.

### Key Learning Objectives

• Understand the fundamental principles underlying ${topic}
• Master the core concepts and terminology
• Apply knowledge to real-world scenarios
• Develop problem-solving skills in this domain

### Core Concepts

1. **Foundation Principles**: The basic building blocks and theoretical framework
2. **Practical Applications**: How these concepts are applied in industry
3. **Best Practices**: Proven methods and approaches for success
4. **Common Pitfalls**: Mistakes to avoid and how to overcome challenges

### Implementation Strategies

When working with ${topic}, consider these strategic approaches:

• Start with fundamental concepts before advancing to complex topics
• Practice regularly with hands-on exercises and projects
• Stay updated with latest developments and trends
• Connect with communities and experts in the field

### Resources for Further Learning

Continue your education with these recommended resources and practice opportunities to deepen your understanding of ${topic}.`
      }));
      setIsLoading(false);
    }, 2000);
  };

  const handleRetry = () => {
    setHasError(false);
    setIsLoading(true);
    
    setTimeout(() => {
      setIsLoading(false);
    }, 1500);
  };

  if (hasError) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-16">
          <ErrorState 
            onRetry={handleRetry}
            onGenerateNew={handleGenerateNew}
          />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        {isLoading ? (
          <>
            {/* Loading header */}
            <div className="bg-gradient-to-r from-primary/5 to-secondary/5 border-b border-border">
              <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <div className="animate-pulse">
                  <div className="h-8 bg-muted rounded-md w-3/4 mb-2"></div>
                  <div className="h-4 bg-muted rounded w-1/2"></div>
                </div>
              </div>
            </div>
            <LoadingSkeleton />
          </>
        ) : (
          <>
            <NotesHeader 
              topic={notesData?.topic}
              language={notesData?.language}
              onGenerateNew={handleGenerateNew}
            />
            
            <NotesContent 
              content={notesData?.content}
              language={currentLanguage}
              isRTL={isRTL}
            />
            
            <RelatedTopics 
              currentTopic={notesData?.topic}
              onTopicSelect={handleTopicSelect}
            />
            
            {/* Bottom action section */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-t border-border bg-muted/20">
              <div className="text-center">
                <h3 className="text-lg font-heading font-medium text-foreground mb-4">
                  Need different notes?
                </h3>
                <p className="text-text-secondary mb-6 max-w-md mx-auto">
                  Generate study notes on any topic in your preferred language with our AI-powered tool.
                </p>
                <Button
                  variant="default"
                  size="lg"
                  iconName="Plus"
                  iconPosition="left"
                  onClick={handleGenerateNew}
                >
                  Generate New Notes
                </Button>
              </div>
            </div>
            
            <FloatingToolbar 
              content={notesData?.content}
              onCopy={handleCopy}
            />
          </>
        )}
      </main>
    </div>
  );
};

export default GeneratedNotesDisplay;