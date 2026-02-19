import React, { useState, useRef } from 'react';

export default function QueueVisualizer({ onBack }) {
  const [queue, setQueue] = useState([]);
  const [input, setInput] = useState('');
  const [message, setMessage] = useState('');
  const [anim, setAnim] = useState({ type: '', idx: -1 });
  const animTimeout = useRef();

  function enqueue() {
    if (input === '') {
      setMessage('Enter a value to enqueue!');
      return;
    }
    setQueue(prev => {
      const newQueue = [...prev, input];
      setAnim({ type: 'enqueue', idx: newQueue.length - 1 });
      clearTimeout(animTimeout.current);
      animTimeout.current = setTimeout(() => setAnim({ type: '', idx: -1 }), 500);
      return newQueue;
    });
    setInput('');
    setMessage('Enqueued!');
  }

  function dequeue() {
    if (queue.length === 0) {
      setMessage('Queue is empty!');
      return;
    }
    setAnim({ type: 'dequeue', idx: 0 });
    clearTimeout(animTimeout.current);
    animTimeout.current = setTimeout(() => {
      setQueue(queue.slice(1));
      setAnim({ type: '', idx: -1 });
    }, 400);
    setMessage('Dequeued!');
  }

  function front() {
    if (queue.length === 0) {
      setMessage('Queue is empty!');
      return;
    }
    setMessage('Front: ' + queue[0]);
  }

  function clear() {
    setQueue([]);
    setMessage('Queue cleared!');
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'radial-gradient(circle at 60% 40%, #232946 60%, #16161a 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-start',
        padding: '0 0 40px 0',
      }}
    >
      <div
        style={{
          background: 'rgba(36, 40, 59, 0.97)',
          borderRadius: 32,
          boxShadow: '0 8px 32px #00eaff33, 0 1.5px 8px #181c2f77',
          padding: '2.7rem 2.7rem 2.2rem 2.7rem',
          /* width: '97%', */
          textAlign: 'center',
          border: '2.5px solid #00eaff',
          backdropFilter: 'blur(8px)',
          position: 'relative',
          /* minWidth: 320, */
          marginTop: 48,
          overflowX: 'visible',
        }}
      >
        <h2
          style={{
            fontSize: '2.3rem',
            fontWeight: 900,
            letterSpacing: 2,
            color: '#00eaff',
            marginBottom: 8,
            textShadow: '0 2px 16px #00eaff99, 0 1px 2px #fff',
          }}
        >
          🚎 Queue Visualizer
        </h2>
        <div style={{ color: '#b8c1ec', fontWeight: 600, fontSize: '1.1rem', marginBottom: 18, letterSpacing: 1 }}>
          Visualize queue operations step by step
        </div>
        <div style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, marginBottom: 18
        }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.7rem 1.1rem', justifyContent: 'center', alignItems: 'center' }}>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Value"
              style={{ fontSize: '1.1rem', borderRadius: 8, border: '2px solid #00eaff', padding: '6px 14px', background: 'rgba(255,255,255,0.13)', color: '#fff', fontWeight: 600, outline: 'none', minWidth: 90, marginRight: 8 }}
            />
            <FunButton style={{ background: 'linear-gradient(90deg,#ffb347,#ff416c)', color: '#fff', minWidth: 100, padding: '10px 26px' }} onClick={enqueue}>Enqueue</FunButton>
            <FunButton style={{ background: 'linear-gradient(90deg,#7f53ac,#00eaff)', color: '#fff', minWidth: 100, padding: '10px 26px' }} onClick={dequeue}>Dequeue</FunButton>
            <FunButton style={{ background: 'linear-gradient(90deg,#00eaff,#fff)', color: '#181c2f', minWidth: 100, padding: '10px 26px' }} onClick={front}>Front</FunButton>
            <FunButton style={{ background: 'linear-gradient(90deg,#fff,#00eaff)', color: '#181c2f', border: '2px solid #00eaff', minWidth: 100, padding: '10px 26px' }} onClick={clear}>Clear</FunButton>
          </div>
          <div style={{ minHeight: '2rem', color: '#00eaff', fontWeight: 'bold', fontSize: '1.1rem', marginBottom: 0 }}>{message}</div>
        </div>
        <div style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, margin: '2rem 0 1.2rem 0'
        }}>
          <div style={{ color: '#b8c1ec', fontWeight: 600, fontSize: '1.08rem', marginBottom: 2 }}>Current Queue</div>
          <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', minHeight: '60px', background: 'rgba(24,28,47,0.7)', borderRadius: 14, boxShadow: '0 2px 12px #00eaff33', padding: '1rem 0.5rem', border: '1.5px solid #00eaff55', justifyContent: 'center', minWidth: 120 }}>
            {queue.length === 0 && <span style={{ color: '#bbb', fontWeight: 700, fontSize: '1.1rem', letterSpacing: 1 }}>Queue is empty</span>}
            {queue.map((item, idx) => (
              <div
                key={idx}
                style={{
                  width: '60px',
                  height: '36px',
                  background: anim.type === 'enqueue' && anim.idx === idx
                    ? 'linear-gradient(90deg, #ffb347 0%, #ff416c 100%)'
                    : anim.type === 'dequeue' && anim.idx === idx
                    ? 'linear-gradient(90deg, #7f53ac 0%, #00eaff 100%)'
                    : 'linear-gradient(90deg, #00eaff 0%, #7f53ac 100%)',
                  color: '#fff',
                  border: '2px solid #00eaff',
                  borderRadius: '10px',
                  margin: '2px 0',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.2rem',
                  fontWeight: 'bold',
                  boxShadow: '0 2px 8px #00eaff33',
                  transition: 'all 0.3s',
                  letterSpacing: 1,
                  position: 'relative',
                }}
              >
                {item}
                {idx === 0 && queue.length > 0 && <span style={{ position: 'absolute', top: '-18px', left: '0', fontSize: '0.8rem', color: '#00eaff' }}>Front</span>}
                {idx === queue.length - 1 && queue.length > 0 && <span style={{ position: 'absolute', bottom: '-18px', left: '0', fontSize: '0.8rem', color: '#ffb347' }}>Rear</span>}
              </div>
            ))}
          </div>
        </div>
        <div style={{ color: '#b8c1ec', fontSize: '1rem', marginBottom: '1rem', marginTop: 8 }}>
          <div>Time Complexity: <b>Enqueue/Dequeue/Front = O(1)</b></div>
          <div>Space Complexity: <b>O(n)</b> (n = number of elements)</div>
        </div>
        <FunButton style={{ marginTop: 8, background: 'linear-gradient(90deg,#fff,#00eaff)', color: '#181c2f', border: '2px solid #00eaff', minWidth: 120 }} onClick={onBack}>⬅️ Back</FunButton>
      </div>
    </div>
  );
}
// FunButton styled like StackQuestions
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
