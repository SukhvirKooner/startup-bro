import React from 'react';
import { APIError } from '../types';

interface ErrorDisplayProps {
  error: APIError;
  onRetry: () => void;
  onRandom: () => void;
}

const ErrorDisplay: React.FC<ErrorDisplayProps> = ({ error, onRetry, onRandom }) => {
  const getErrorEmoji = (code: APIError['code']): string => {
    switch (code) {
      case 'HTTP_ERROR': return '🔥';
      case 'TIMEOUT': return '⏰';
      case 'INVALID_JSON': return '🤖';
      case 'SCHEMA_FAIL': return '📋';
      default: return '💀';
    }
  };

  const getErrorTitle = (code: APIError['code']): string => {
    switch (code) {
      case 'HTTP_ERROR': return 'The bro is too cooked right now';
      case 'TIMEOUT': return 'Bro timed out';
      case 'INVALID_JSON': return 'Bro returned nonsense';
      case 'SCHEMA_FAIL': return 'Bro format failed';
      default: return 'The bro crashed';
    }
  };

  const getErrorMessage = (code: APIError['code']): string => {
    switch (code) {
      case 'HTTP_ERROR': return 'The AI APIs are having issues. This happens sometimes!';
      case 'TIMEOUT': return 'The request took too long. The servers might be busy.';
      case 'INVALID_JSON': return 'Got a weird response that we couldn\'t parse.';
      case 'SCHEMA_FAIL': return 'The response didn\'t match what we expected.';
      default: return 'Something went wrong. It\'s not you, it\'s us.';
    }
  };

  return (
    <div className="error-container">
      <div className="error-card">
        <div className="error-icon">
          {getErrorEmoji(error.code)}
        </div>
        
        <h2 className="error-title">
          {getErrorTitle(error.code)}
        </h2>
        
        <p className="error-message">
          {getErrorMessage(error.code)}
        </p>
        
        <div className="error-details">
          <code>{error.message}</code>
        </div>
        
        <div className="error-actions">
          <button 
            onClick={onRetry}
            className="retry-button"
          >
            🔄 Try Again
          </button>
          
          <button 
            onClick={onRandom}
            className="random-retry-button"
          >
            🎲 Random Instead
          </button>
        </div>
        
        <div className="error-tips">
          <h4>💡 Pro Tips:</h4>
          <ul>
            <li>Try the Random button for instant brain rot</li>
            <li>Check your internet connection</li>
            <li>Sometimes the AI is just having a moment</li>
            <li>Refresh the page if nothing works</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ErrorDisplay;
