
import { useState } from 'react';
import './App.css';
import StackVisualizer from './StackVisualizer';
import QueueVisualizer from './QueueVisualizer';
import StackQuestions from './StackQuestions';
import QueueQuestions from './QueueQuestions';

function App() {
  const [screen, setScreen] = useState('home');
  const [showChallenges, setShowChallenges] = useState(false);

  return (
    <div className="game-bg">
      <div className="animated-circles">
        <div className="circle c1"></div>
        <div className="circle c2"></div>
        <div className="circle c3"></div>
      </div>
      {screen === 'home' && (
        <div className="game-card">
          <h1 className="game-title">🕹️ Stack & Queue <span className="rainbow">Playground</span></h1>
          <p className="game-desc">Welcome! Choose a data structure to play and learn:</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', margin: '2rem 0' }}>
            <button className="game-btn" onClick={() => setScreen('stack')}>🧱 Stack</button>
            <button className="game-btn" onClick={() => setScreen('queue')}>🚎 Queue</button>
          </div>
          <p className="game-footer">Learn by doing! Visualize, play, and master Stack & Queue.</p>
        </div>
      )}
      {screen === 'stack' && (
        <div className="game-card">
          <h2 className="game-title">🧱 Stack Visualizer</h2>
          <div style={{ margin: '1rem 0' }}>
            <button className="game-btn" onClick={() => setShowChallenges((v) => !v)}>
              🎯 {showChallenges ? 'Hide' : 'Show'} Stack Challenges
            </button>
          </div>
          <StackVisualizer onBack={() => setScreen('home')} />
          {showChallenges && (
            <div style={{ marginTop: '2rem', borderTop: '2px dashed #646cff', paddingTop: '2rem' }}>
              <StackQuestions onBack={() => setShowChallenges(false)} />
            </div>
          )}
        </div>
      )}
      {screen === 'queue' && (
        <div className="game-card">
          <QueueSection onBack={() => setScreen('home')} />
        </div>
      )}
    </div>
  );
}

function QueueSection({ onBack }) {
  const [showChallenges, setShowChallenges] = useState(false);
  return (
    <div>
      <h2>🚎 Queue Visualizer</h2>
      <div style={{ margin: '1rem 0' }}>
        <button className="card" style={{ fontSize: '1.1rem', marginRight: '1rem' }} onClick={() => setShowChallenges((v) => !v)}>
          🎯 {showChallenges ? 'Hide' : 'Show'} Queue Challenges
        </button>
      </div>
      <QueueVisualizer onBack={onBack} />
      {showChallenges && (
        <div style={{ marginTop: '2rem', borderTop: '2px dashed #646cff', paddingTop: '2rem' }}>
          <QueueQuestions onBack={() => setShowChallenges(false)} />
        </div>
      )}
    </div>
  );
}

export default App;


