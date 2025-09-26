import React, { useState } from 'react';
import { GeneratorInputs } from '../types';

interface InputFormProps {
  onGenerate: (inputs: GeneratorInputs) => void;
  loading: boolean;
}

const InputForm: React.FC<InputFormProps> = ({ onGenerate, loading }) => {
  const [inputs, setInputs] = useState<GeneratorInputs>({
    seed: null,
    user_idea: null,
    bro_level: 'classic'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const finalInputs = {
      ...inputs,
      seed: inputs.seed || null,
      user_idea: inputs.user_idea || null
    };
    
    onGenerate(finalInputs);
  };

  const handleRandom = () => {
    // Generate random seed and clear inputs that are empty
    const adjectives = ['viral', 'disruptive', 'scalable', 'based', 'alpha', 'sigma', 'cracked', 'bussin'];
    const nouns = ['hustle', 'grind', 'stack', 'moonshot', 'bag', 'vision', 'energy', 'momentum'];
    const randomNum = Math.floor(Math.random() * 10000);
    
    const adjective = adjectives[Math.floor(Math.random() * adjectives.length)];
    const noun = nouns[Math.floor(Math.random() * nouns.length)];
    const newSeed = `${adjective}-${noun}-${randomNum}`;
    
    // Auto-generate if inputs are empty, preserve non-empty inputs
    const finalInputs = {
      seed: newSeed,
      user_idea: inputs.user_idea || null,
      bro_level: inputs.bro_level
    };
    
    setInputs(finalInputs);
    onGenerate(finalInputs);
  };

  return (
    <div className="form-container">
      <div className="form-header">
        <h1 className="form-title">🧠💀 Startup Bro</h1>
        <p className="form-subtitle">Brain Rot Idea Generator v2.0</p>
      </div>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">
            🎯 Seed (optional)
          </label>
          <input
            type="text"
            className="form-input"
            value={inputs.seed || ''}
            onChange={(e) => setInputs(prev => ({ 
              ...prev, 
              seed: e.target.value || null 
            }))}
            placeholder="e.g., viral-hustle-420"
          />
        </div>

        <div className="form-group">
          <label className="form-label">
            💡 Your Idea (optional - gets bro-ified)
          </label>
          <textarea
            className="form-textarea"
            value={inputs.user_idea || ''}
            onChange={(e) => setInputs(prev => ({ 
              ...prev, 
              user_idea: e.target.value || null 
            }))}
            placeholder="e.g., AI nap pods for offices that optimize break schedules"
            rows={3}
          />
        </div>

        <div className="form-group">
          <label className="form-label">
            🔥 Bro Level
          </label>
          <select
            className="form-select bro-level-select"
            value={inputs.bro_level}
            onChange={(e) => setInputs(prev => ({ 
              ...prev, 
              bro_level: e.target.value as 'lite' | 'classic' | 'unhinged'
            }))}
          >
            <option value="lite">😇 Lite (2-3 buzzwords)</option>
            <option value="classic">😎 Classic (3-5 buzzwords)</option>
            <option value="unhinged">🤯 Unhinged (5-7 buzzwords)</option>
          </select>
        </div>

        <div className="button-row">
          <button 
            type="submit" 
            className="generate-button"
            disabled={loading}
          >
            {loading && <span className="loading-spinner"></span>}
            {loading ? 'Cooking...' : '🚀 Generate'}
          </button>
          
          <button 
            type="button" 
            className="random-button"
            onClick={handleRandom}
            disabled={loading}
          >
            🎲 Random
          </button>
        </div>
      </form>
    </div>
  );
};

export default InputForm;
