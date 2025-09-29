import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import WelcomeSection from './components/WelcomeSection';
import TopicInput from './components/TopicInput';
import LanguageSelector from './components/LanguageSelector';
import GenerateButton from './components/GenerateButton';
import LoadingState from './components/LoadingState';
import NotesDisplay from './components/NotesDisplay';
import ErrorMessage from './components/ErrorMessage';

const AIStudyNotesGenerator = () => {
  const [topic, setTopic] = useState('');
  const [language, setLanguage] = useState('en');
  const [loading, setLoading] = useState(false);
  const [generatedNotes, setGeneratedNotes] = useState('');
  const [error, setError] = useState('');

  // Mock AI-generated study notes based on topic
  const mockNotesDatabase = {
    'photosynthesis': `# Photosynthesis Study Notes

## Definition
Photosynthesis is the biological process by which plants, algae, and some bacteria convert light energy (usually from sunlight) into chemical energy stored in glucose molecules.

## Key Components
### Reactants
- Carbon dioxide (CO₂) from the atmosphere
- Water (H₂O) from the soil
- Sunlight energy

### Products
- Glucose (C₆H₁₂O₆) - primary energy storage
- Oxygen (O₂) - released as byproduct

## Chemical Equation
6CO₂ + 6H₂O + light energy → C₆H₁₂O₆ + 6O₂

## Two Main Stages

### 1. Light-Dependent Reactions (Photo Stage)
**Location:** Thylakoid membranes of chloroplasts
**Process:**
- Chlorophyll absorbs light energy
- Water molecules split (photolysis)
- ATP and NADPH produced
- Oxygen released as waste product

### 2. Light-Independent Reactions (Calvin Cycle)
**Location:** Stroma of chloroplasts
**Process:**
- CO₂ fixation occurs
- ATP and NADPH from light reactions used
- Glucose molecules synthesized
- Cycle regenerates to continue process

## Factors Affecting Photosynthesis
1. **Light Intensity** - Higher intensity increases rate up to saturation point
2. **Carbon Dioxide Concentration** - More CO₂ generally increases rate
3. **Temperature** - Optimal range exists; too high denatures enzymes
4. **Water Availability** - Essential reactant; shortage limits process
5. **Chlorophyll Content** - More chlorophyll enables better light absorption

## Importance
- Primary source of energy for most life on Earth
- Produces oxygen essential for aerobic respiration
- Removes CO₂ from atmosphere
- Foundation of food chains and ecosystems
- Basis for fossil fuel formation over geological time

## Study Tips
- Remember the equation and be able to balance it
- Understand the relationship between photosynthesis and cellular respiration
- Know the specific locations where each stage occurs
- Practice identifying limiting factors in different scenarios`,

    'world war ii': `# World War II Study Notes

## Timeline Overview
**Duration:** September 1, 1939 - September 2, 1945
**Total Duration:** 6 years and 1 day

## Major Causes
### Immediate Causes
- Germany's invasion of Poland (September 1, 1939)
- Failure of appeasement policies
- Nazi-Soviet Non-Aggression Pact

### Long-term Causes
- Treaty of Versailles consequences
- Rise of totalitarian regimes
- Economic instability from Great Depression
- Failure of League of Nations

## Key Players

### Allied Powers
- **United Kingdom** - Winston Churchill (Prime Minister)
- **Soviet Union** - Joseph Stalin
- **United States** - Franklin D. Roosevelt, Harry S. Truman
- **China** - Chiang Kai-shek
- **France** - Charles de Gaulle (Free France)

### Axis Powers
- **Germany** - Adolf Hitler
- **Japan** - Emperor Hirohito, Hideki Tojo
- **Italy** - Benito Mussolini

## Major Theaters of War

### European Theater
**Key Events:**
- Blitzkrieg tactics in Poland and France
- Battle of Britain (1940)
- Operation Barbarossa - German invasion of USSR (1941)
- D-Day Normandy landings (June 6, 1944)
- Battle of Stalingrad (1942-1943)
- Liberation of concentration camps
- Fall of Berlin (May 1945)

### Pacific Theater
**Key Events:**
- Pearl Harbor attack (December 7, 1941)
- Battle of Midway (June 1942)
- Island-hopping campaign
- Atomic bombings of Hiroshima and Nagasaki (August 1945)
- Japanese surrender (September 2, 1945)

## Turning Points
1. **Battle of Stalingrad** (1942-1943) - German advance halted
2. **Battle of Midway** (1942) - Japanese naval power crippled
3. **D-Day** (1944) - Second front opened in Europe
4. **Entry of United States** (1941) - Industrial and military might added

## Holocaust
- Systematic genocide of 6 million Jews
- Additional millions of Roma, disabled, political prisoners killed
- Concentration and extermination camps
- Nuremberg Trials held post-war for war crimes

## Consequences
### Immediate Effects
- 70-85 million deaths worldwide
- Massive destruction of cities and infrastructure
- Displacement of millions of people
- Economic devastation in Europe and Asia

### Long-term Impact
- Emergence of USA and USSR as superpowers
- Beginning of Cold War tensions
- Creation of United Nations
- Decolonization movements accelerated
- Marshall Plan for European reconstruction
- Division of Germany and Berlin

## Study Tips
- Create timeline with major battles and events
- Understand cause-and-effect relationships
- Know key figures and their roles
- Study maps showing territorial changes
- Connect WWII events to Cold War origins`,

    'machine learning': `# Machine Learning Study Notes

## Definition
Machine Learning (ML) is a subset of artificial intelligence that enables computers to learn and make decisions from data without being explicitly programmed for every task.

## Types of Machine Learning

### 1. Supervised Learning
**Definition:** Learning with labeled training data
**Goal:** Predict outcomes for new, unseen data

**Subtypes:**
- **Classification:** Predicting categories/classes
  - Examples: Email spam detection, image recognition
  - Algorithms: Decision Trees, Random Forest, SVM, Neural Networks
  
- **Regression:** Predicting continuous numerical values
  - Examples: House price prediction, stock market forecasting
  - Algorithms: Linear Regression, Polynomial Regression, Ridge Regression

### 2. Unsupervised Learning
**Definition:** Learning patterns from data without labeled examples
**Goal:** Discover hidden structures in data

**Common Techniques:**
- **Clustering:** Grouping similar data points
  - K-Means, Hierarchical Clustering, DBSCAN
- **Association Rules:** Finding relationships between variables
- **Dimensionality Reduction:** Simplifying data while preserving information
  - Principal Component Analysis (PCA), t-SNE

### 3. Reinforcement Learning
**Definition:** Learning through interaction with environment
**Goal:** Maximize cumulative reward through trial and error
**Examples:** Game playing (AlphaGo), robotics, autonomous vehicles

## Key Concepts

### Training Process
1. **Data Collection:** Gather relevant dataset
2. **Data Preprocessing:** Clean, normalize, and prepare data
3. **Feature Selection:** Choose relevant input variables
4. **Model Selection:** Pick appropriate algorithm
5. **Training:** Algorithm learns from training data
6. **Validation:** Test model performance on unseen data
7. **Deployment:** Use model for real-world predictions

### Model Evaluation Metrics
**Classification:**
- Accuracy: Percentage of correct predictions
- Precision: True positives / (True positives + False positives)
- Recall: True positives / (True positives + False negatives)
- F1-Score: Harmonic mean of precision and recall

**Regression:**
- Mean Absolute Error (MAE)
- Mean Squared Error (MSE)
- Root Mean Squared Error (RMSE)
- R-squared (coefficient of determination)

## Common Algorithms

### Linear Models
- **Linear Regression:** Simple, interpretable, good baseline
- **Logistic Regression:** For binary classification problems

### Tree-Based Models
- **Decision Trees:** Easy to interpret, handles mixed data types
- **Random Forest:** Ensemble of decision trees, reduces overfitting
- **Gradient Boosting:** Sequential learning, high performance

### Neural Networks
- **Multilayer Perceptron:** Basic neural network architecture
- **Convolutional Neural Networks (CNN):** Excellent for image data
- **Recurrent Neural Networks (RNN):** Good for sequential data

## Important Challenges

### Overfitting vs Underfitting
- **Overfitting:** Model memorizes training data, poor generalization
- **Underfitting:** Model too simple, misses important patterns
- **Solution:** Cross-validation, regularization, proper model complexity

### Data Quality Issues
- Missing values
- Outliers and noise
- Biased or unrepresentative samples
- Insufficient data quantity

### Bias and Fairness
- Algorithmic bias from training data
- Fairness across different demographic groups
- Ethical considerations in AI deployment

## Applications
- **Healthcare:** Disease diagnosis, drug discovery
- **Finance:** Credit scoring, fraud detection, algorithmic trading
- **Technology:** Search engines, recommendation systems, voice assistants
- **Transportation:** Autonomous vehicles, route optimization
- **Marketing:** Customer segmentation, targeted advertising

## Study Tips
- Practice with real datasets (Kaggle, UCI ML Repository)
- Understand when to use each algorithm type
- Focus on data preprocessing and feature engineering
- Learn to evaluate and interpret model results
- Stay updated with latest developments in the field`
  };

  const simulateAIGeneration = (inputTopic, selectedLanguage) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Simulate random failures (10% chance)
        if (Math.random() < 0.1) {
          reject(new Error('AI service temporarily unavailable. Please try again in a few moments.'));
          return;
        }

        const topicKey = inputTopic.toLowerCase();
        let notes = '';

        // Find matching topic in mock database
        const matchingKey = Object.keys(mockNotesDatabase).find(key => 
          topicKey.includes(key) || key.includes(topicKey)
        );

        if (matchingKey) {
          notes = mockNotesDatabase[matchingKey];
        } else {
          // Generate generic notes for unknown topics
          notes = `# ${inputTopic} Study Notes

## Overview
This topic covers the fundamental concepts and principles related to ${inputTopic}. Understanding these core elements is essential for mastering the subject.

## Key Concepts
### Definition
${inputTopic} refers to the systematic study and understanding of the principles, methods, and applications within this field.

### Important Components
1. **Theoretical Foundation**
   - Core principles and theories
   - Historical development and evolution
   - Key terminology and definitions

2. **Practical Applications**
   - Real-world implementations
   - Case studies and examples
   - Current industry practices

3. **Methods and Techniques**
   - Standard approaches and methodologies
   - Tools and technologies used
   - Best practices and guidelines

## Key Areas of Study
- Fundamental principles and concepts
- Historical context and development
- Current trends and innovations
- Future directions and possibilities
- Practical applications and use cases

## Important Considerations
- Critical thinking and analysis skills
- Problem-solving approaches
- Ethical considerations and implications
- Interdisciplinary connections
- Continuous learning and adaptation

## Study Strategies
1. **Active Learning**
   - Take detailed notes during study sessions
   - Create concept maps and visual aids
   - Practice with real-world examples

2. **Regular Review**
   - Schedule periodic review sessions
   - Use spaced repetition techniques
   - Test understanding with practice questions

3. **Application Practice**
   - Work on practical exercises
   - Engage in hands-on projects
   - Seek opportunities for real-world application

## Additional Resources
- Academic textbooks and journals
- Online courses and tutorials
- Professional associations and communities
- Industry reports and case studies
- Expert interviews and lectures

## Summary
Mastering ${inputTopic} requires a combination of theoretical understanding and practical application. Focus on building a strong foundation while staying current with developments in the field.`;
        }

        // Simulate language-specific content (in real app, this would be translated)
        if (selectedLanguage !== 'en') {
          notes = `[Content generated in ${selectedLanguage.toUpperCase()}]\n\n` + notes;
        }

        resolve(notes);
      }, 2000 + Math.random() * 3000); // 2-5 second delay
    });
  };

  const handleGenerateNotes = async () => {
    if (!topic?.trim()) {
      setError('Please enter a study topic to generate notes.');
      return;
    }

    if (!language) {
      setError('Please select a preferred language for your notes.');
      return;
    }

    setLoading(true);
    setError('');
    setGeneratedNotes('');

    try {
      let notes = await simulateAIGeneration(topic, language);
      setGeneratedNotes(notes);
    } catch (err) {
      setError(err?.message);
    } finally {
      setLoading(false);
    }
  };

  const handleClearNotes = () => {
    setGeneratedNotes('');
    setError('');
    setTopic('');
    setLanguage('en');
  };

  const handleTopicChange = (e) => {
    setTopic(e?.target?.value);
    if (error) setError(''); // Clear error when user starts typing
  };

  const handleLanguageChange = (selectedLanguage) => {
    setLanguage(selectedLanguage);
    if (error) setError(''); // Clear error when user makes selection
  };

  const handleRetry = () => {
    setError('');
    handleGenerateNotes();
  };

  const handleDismissError = () => {
    setError('');
  };

  // Load saved language preference on component mount
  useEffect(() => {
    const savedLanguage = localStorage.getItem('preferredLanguage');
    if (savedLanguage) {
      setLanguage(savedLanguage);
    }
  }, []);

  // Save language preference when changed
  useEffect(() => {
    if (language) {
      localStorage.setItem('preferredLanguage', language);
    }
  }, [language]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <WelcomeSection />
          
          <div className="max-w-2xl mx-auto">
            <div className="bg-card border border-border rounded-xl p-6 sm:p-8 shadow-sm">
              <div className="space-y-6">
                <TopicInput
                  value={topic}
                  onChange={handleTopicChange}
                  disabled={loading}
                  error={error && !topic?.trim() ? 'Topic is required' : ''}
                />
                
                <LanguageSelector
                  value={language}
                  onChange={handleLanguageChange}
                  disabled={loading}
                />
                
                <GenerateButton
                  onClick={handleGenerateNotes}
                  loading={loading}
                  disabled={!topic?.trim() || !language}
                />
              </div>
            </div>

            {loading && (
              <LoadingState message="Our AI is analyzing your topic and creating comprehensive study notes..." />
            )}

            <ErrorMessage
              message={error}
              onRetry={topic?.trim() && language ? handleRetry : undefined}
              onDismiss={handleDismissError}
            />

            <NotesDisplay
              notes={generatedNotes}
              topic={topic}
              language={language}
              onClear={handleClearNotes}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default AIStudyNotesGenerator;