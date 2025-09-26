import React, { useState } from 'react';
import { GeneratorInputs, GeneratorOutput, APIError } from './types';
import { generateIdea, generateMockIdea } from './api';
import InputForm from './components/InputForm';
import OutputDisplay from './components/OutputDisplay';
import ErrorDisplay from './components/ErrorDisplay';
import './App.css';

type AppState = 'input' | 'loading' | 'output' | 'error';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>('input');
  const [output, setOutput] = useState<GeneratorOutput | null>(null);
  const [error, setError] = useState<APIError | null>(null);
  const [provider, setProvider] = useState<string>('');
  const [lastInputs, setLastInputs] = useState<GeneratorInputs | null>(null);

  const handleGenerate = async (inputs: GeneratorInputs) => {
    setState('loading');
    setLastInputs(inputs);
    setError(null);
    setOutput(null);

    try {
      // For development, use mock data if API keys aren't configured
      const hasApiKeys = import.meta.env.VITE_GROQ_API_KEY && import.meta.env.VITE_GEMINI_API_KEY;
      
      if (!hasApiKeys) {
        console.log('🔧 Using mock data (API keys not configured)');
        await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate API delay
        const mockResult = generateMockIdea(inputs);
        setOutput(mockResult);
        setProvider('mock');
        setState('output');
        return;
      }

      const response = await generateIdea(inputs);
      
      if (response.success && response.data) {
        setOutput(response.data);
        setProvider(response.provider || 'unknown');
        setState('output');
      } else if (response.error) {
        setError(response.error);
        setState('error');
      }
    } catch (err) {
      console.error('Unexpected error:', err);
      setError({
        code: 'HTTP_ERROR',
        message: 'Unexpected error occurred',
        action: 'Try again or use Random'
      });
      setState('error');
    }
  };

  const handleReset = () => {
    setState('input');
    setOutput(null);
    setError(null);
    setProvider('');
    setLastInputs(null);
  };

  const handleRetry = () => {
    if (lastInputs) {
      handleGenerate(lastInputs);
    } else {
      handleReset();
    }
  };

  const handleRandomFromError = () => {
    // Generate random inputs and try again
    const adjectives = ['viral', 'disruptive', 'based', 'alpha', 'cracked'];
    const nouns = ['hustle', 'grind', 'vision', 'energy', 'momentum'];
    const randomNum = Math.floor(Math.random() * 10000);
    
    const adjective = adjectives[Math.floor(Math.random() * adjectives.length)];
    const noun = nouns[Math.floor(Math.random() * nouns.length)];
    
    const randomInputs: GeneratorInputs = {
      seed: `${adjective}-${noun}-${randomNum}`,
      user_idea: null,
      bro_level: 'classic'
    };
    
    handleGenerate(randomInputs);
  };

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1 className="title">🧠💀 Startup Bro</h1>
          <p className="subtitle">
            Brain Rot Idea Generator v2.0 — One-click satirical startup ideas
          </p>
        </header>

        <main className="main">
          {state === 'input' && (
            <InputForm onGenerate={handleGenerate} loading={false} />
          )}
          
          {state === 'loading' && (
            <div className="loading-container">
              <div className="loading-spinner-large"></div>
              <p className="loading-text">Cooking up some brain rot...</p>
              <p className="loading-subtext">This might take a few seconds</p>
            </div>
          )}
          
          {state === 'output' && output && (
            <OutputDisplay 
              output={output} 
              onReset={handleReset} 
              provider={provider}
            />
          )}
          
          {state === 'error' && error && (
            <ErrorDisplay 
              error={error} 
              onRetry={handleRetry} 
              onRandom={handleRandomFromError}
            />
          )}
        </main>

        <footer className="footer">
          <p>⚠️ Satirical brain rot content. Not investment advice.</p>
          <p className="footer-credits">
            Made by <a href="https://twitter.com/Sukhvir_Kooner" target="_blank" rel="noopener noreferrer">@Sukhvir_Kooner</a>, <a href="https://twitter.com/cookeddev" target="_blank" rel="noopener noreferrer">@cookeddev</a>, <a href="https://twitter.com/advolt" target="_blank" rel="noopener noreferrer">@advolt</a>
          </p>
        </footer>
      </div>
    </div>
  );
};

export default App;
