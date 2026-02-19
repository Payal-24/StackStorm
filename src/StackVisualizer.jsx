

import { useState, useRef } from 'react';
import './App.css';

export default function StackVisualizer({ onBack }) {
  const [stack, setStack] = useState([]);
  const [input, setInput] = useState('');
  const [message, setMessage] = useState('');
  const [anim, setAnim] = useState({ type: '', idx: -1 });
  const [popped, setPopped] = useState(null);
  const animTimeout = useRef();

  function push() {
    if (input === '') {
      setMessage('Enter a value to push!');
      return;
    }
    setStack(prev => {
      const newStack = [...prev, input];
      setAnim({ type: 'push', idx: newStack.length - 1 });
      clearTimeout(animTimeout.current);
      animTimeout.current = setTimeout(() => setAnim({ type: '', idx: -1 }), 500);
      return newStack;
    });
    setInput('');
    setMessage('Pushed!');
    setPopped(null);
  }

  function pop() {
    if (stack.length === 0) {
      setMessage('Stack is empty!');
      return;
    }
    setAnim({ type: 'pop', idx: stack.length - 1 });
    setPopped(stack[stack.length - 1]);
    clearTimeout(animTimeout.current);
    animTimeout.current = setTimeout(() => {
      setStack(prev => prev.slice(0, -1));
      setAnim({ type: '', idx: -1 });
    }, 400);
    setMessage('Popped!');
  }

  function peek() {
    if (stack.length === 0) {
      setMessage('Stack is empty!');
      return;
    }
    setMessage('Top: ' + stack[stack.length - 1]);
  }

  function clear() {
    setStack([]);
    setMessage('Stack cleared!');
    setPopped(null);
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'radial-gradient(circle at 60% 40%, #232946 60%, #16161a 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'flex-start',
      padding: '0 0 40px 0',
    }}>
      <div style={{
        marginTop: 48,
        marginBottom: 32,
        background: 'rgba(36, 40, 59, 0.97)',
        borderRadius: 32,
        boxShadow: '0 8px 32px #00eaff33, 0 1.5px 8px #181c2f77',
        padding: '2.7rem 2.7rem 2.2rem 2.7rem',
        maxWidth: 430,
        width: '97%',
        textAlign: 'center',
        border: '2.5px solid #00eaff',
        backdropFilter: 'blur(8px)',
        position: 'relative',
      }}>
        <h2 style={{
          fontSize: '2.3rem',
          fontWeight: 900,
          letterSpacing: 2,
          color: '#00eaff',
          marginBottom: 18,
          textShadow: '0 2px 16px #00eaff99, 0 1px 2px #fff',
        }}>🧱 Stack Visualizer</h2>
        <div style={{
          margin: '1.7rem 0 1.2rem 0',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: 0,
        }}>
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Enter value"
            style={{
              fontSize: '1.2rem',
              borderRadius: 12,
              border: '2.5px solid #00eaff',
              padding: '10px 22px',
              outline: 'none',
              boxShadow: '0 2px 12px #00eaff33',
              background: 'rgba(255,255,255,0.13)',
              color: '#fff',
              fontWeight: 700,
              transition: 'border 0.2s',
              letterSpacing: 1,
              marginRight: 0,
              marginBottom: 12,
              flex: '1 1 100%',
              maxWidth: 220,
            }}
            onKeyDown={e => { if (e.key === 'Enter') push(); }}
          />
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: 12,
            width: '100%',
            marginTop: 0,
            marginBottom: 0,
          }}>
            <FunButton style={{ minWidth: 90 }} onClick={push}>Push</FunButton>
            <FunButton style={{ minWidth: 90 }} onClick={pop}>Pop</FunButton>
            <FunButton style={{ minWidth: 90 }} onClick={peek}>Peek</FunButton>
            <FunButton style={{ minWidth: 90, background: 'linear-gradient(90deg,#ffb347,#ff416c)', color: '#fff' }} onClick={clear}>Clear</FunButton>
          </div>
        </div>
        <div style={{ minHeight: '2rem', color: '#00eaff', fontWeight: 'bold', fontSize: '1.1rem', marginBottom: 8, textShadow: '0 1px 8px #00eaff55' }}>{message}</div>
        <div style={{
          display: 'flex',
          flexDirection: 'column-reverse',
          alignItems: 'center',
          minHeight: '220px',
          margin: '2rem 0 1.2rem 0',
          background: 'rgba(24,28,47,0.7)',
          borderRadius: 20,
          boxShadow: '0 4px 24px #00eaff33',
          padding: '1.5rem 0.5rem',
          border: '1.5px solid #00eaff55',
        }}>
          {stack.length === 0 && (
            <div style={{ color: '#bbb', fontWeight: 700, fontSize: '1.15rem', letterSpacing: 1 }}>Stack is empty</div>
          )}
          {stack.map((item, idx) => (
            <div
              key={idx}
              className={
                'stack-block' +
                (anim.type === 'push' && anim.idx === idx ? ' stack-push' : '') +
                (anim.type === 'pop' && anim.idx === idx ? ' stack-pop' : '')
              }
              style={{
                background: 'linear-gradient(90deg, #00eaff 0%, #7f53ac 100%)',
                color: '#fff',
                fontWeight: 900,
                fontSize: '1.35rem',
                borderRadius: 14,
                margin: '10px 0',
                minWidth: 80,
                minHeight: 44,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 2px 18px #00eaff77, 0 1px 2px #fff2',
                border: '2.5px solid #00eaff',
                letterSpacing: 2,
                transition: 'all 0.3s',
                filter: 'drop-shadow(0 0 8px #00eaff88)',
                textShadow: '0 1px 8px #fff',
              }}
            >
              {item}
            </div>
          ))}
        </div>
        {popped !== null && (
          <div style={{ margin: '1rem 0', color: '#ff416c', fontWeight: 'bold', fontSize: '1.2rem', textAlign: 'center', transition: 'all 0.4s', textShadow: '0 1px 8px #ff416c55' }}>
            Popped: <span style={{ background: '#fff', color: '#ff416c', borderRadius: 8, padding: '0.2em 0.7em', marginLeft: 4, fontWeight: 700, boxShadow: '0 2px 8px #ff416c33' }}>{popped}</span>
          </div>
        )}
        <div style={{ color: '#00eaff', fontSize: '1rem', marginBottom: '1rem', marginTop: 8, textShadow: '0 1px 8px #00eaff55' }}>
          <div>Time Complexity: <b>Push/Pop/Peek = O(1)</b></div>
          <div>Space Complexity: <b>O(n)</b> (n = number of elements)</div>
        </div>
        <FunButton style={{ marginTop: 8, background: 'linear-gradient(90deg,#fff,#00eaff)', color: '#181c2f', border: '2px solid #00eaff', minWidth: 120 }} onClick={onBack}>⬅️ Back</FunButton>
      </div>
    </div>
  );
}

function FunButton({ children, style, ...props }) {
  return (
    <button
      className="game-btn"
      style={{
        background: 'linear-gradient(90deg, #00eaff 0%, #7f53ac 100%)',
        color: '#fff',
        fontWeight: 800,
        fontSize: '1.1rem',
        borderRadius: 12,
        border: 'none',
        padding: '10px 22px',
        margin: '0 2px',
        boxShadow: '0 2px 12px #00eaff55',
        cursor: 'pointer',
        transition: 'all 0.2s',
        outline: 'none',
        letterSpacing: 1,
        filter: 'drop-shadow(0 0 8px #00eaff88)',
        textShadow: '0 1px 8px #fff',
        ...style,
      }}
      onMouseOver={e => e.currentTarget.style.background = 'linear-gradient(90deg, #7f53ac 0%, #00eaff 100%)'}
      onMouseOut={e => e.currentTarget.style.background = style && style.background ? style.background : 'linear-gradient(90deg, #00eaff 0%, #7f53ac 100%)'}
      {...props}
    >
      {children}
    </button>
  );
}
