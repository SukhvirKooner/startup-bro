import React from 'react';
import { GeneratorOutput } from '../types';

interface OutputDisplayProps {
  output: GeneratorOutput;
  onReset: () => void;
  provider?: string;
}

const OutputDisplay: React.FC<OutputDisplayProps> = ({ output, onReset, provider }) => {
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      // Create a toast notification
      const toast = document.createElement('div');
      toast.textContent = 'Copied! 📋';
      toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: #4CAF50;
        color: white;
        padding: 10px 20px;
        border-radius: 8px;
        z-index: 1000;
        font-size: 14px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
      `;
      document.body.appendChild(toast);
      setTimeout(() => document.body.removeChild(toast), 2000);
    });
  };

  const copyAll = () => {
    const fullText = `💡 Idea: ${output.idea}\n\n🚨 Problem: ${output.problem}\n\n📈 Strategy: ${output.selling_strategy}`;
    copyToClipboard(fullText);
  };

  const shareToTwitter = () => {
    const tweetText = "would u invest in this? try out Startup Bro made by @Sukhvir_Kooner @cookeddev @advolt";
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}`;
    window.open(url, '_blank');
  };

  const extractShortTitle = (idea: string): string => {
    // Extract the first few words as a short title
    const words = idea.split(' ').slice(0, 3);
    return words.join(' ') + (idea.split(' ').length > 3 ? '...' : '');
  };

  return (
    <div className="output-container">
      <div className="output-header">
        <div>
          <h2 className="output-title">🧠💀 Brain Rot Generated</h2>
          {provider && (
            <p className="provider-info">Powered by {provider === 'groq' ? 'Groq ⚡' : 'Gemini 🔮'}</p>
          )}
        </div>
        <div className="header-buttons">
          <button onClick={copyAll} className="copy-button">
            📋 Copy All
          </button>
          <button onClick={shareToTwitter} className="share-button">
            🐦 Share
          </button>
          <button onClick={onReset} className="reset-button">
            🔄 New
          </button>
        </div>
      </div>

      <div className="brain-rot-card">
        <div className="card-header">
          <h3 className="card-title">{extractShortTitle(output.idea)}</h3>
          <span className="brain-rot-badge">🧠💀 Brain Rot Certified</span>
        </div>

        <div className="output-section">
          <h4 className="section-title">💡 The Idea</h4>
          <div 
            className="content-box idea-box"
            onClick={() => copyToClipboard(output.idea)}
            title="Click to copy"
          >
            {output.idea}
          </div>
        </div>

        <div className="output-section">
          <h4 className="section-title">🚨 The Problem</h4>
          <div 
            className="content-box problem-box"
            onClick={() => copyToClipboard(output.problem)}
            title="Click to copy"
          >
            {output.problem}
          </div>
        </div>

        <div className="output-section">
          <h4 className="section-title">📈 The Strategy</h4>
          <div 
            className="content-box strategy-box"
            onClick={() => copyToClipboard(output.selling_strategy)}
            title="Click to copy"
          >
            {output.selling_strategy}
          </div>
        </div>
      </div>

      <div className="share-section">
        <h4 className="section-title">📤 Share This Brain Rot</h4>
        <div className="share-buttons">
          <button 
            onClick={shareToTwitter} 
            className="twitter-share-btn"
          >
            🐦 Tweet this brain rot
          </button>
          <button 
            onClick={copyAll} 
            className="copy-share-btn"
          >
            📋 Copy to clipboard
          </button>
        </div>
      </div>

      <div className="disclaimer">
        ⚠️ This is satirical brain rot content. Not investment advice. All companies and metrics are fictional.
      </div>
    </div>
  );
};

export default OutputDisplay;
