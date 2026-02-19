import React, { useState } from 'react';

export default function QueueQuestions({ onBack }) {
  // Only show the demos directly, no challenge selection
  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'radial-gradient(circle at 60% 40%, #232946 60%, #16161a 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          background: 'none',
          display: 'flex',
          flexDirection: 'row',
          gap: 40,
          alignItems: 'stretch',
          justifyContent: 'center',
          width: '100%',
          maxWidth: 1100,
          margin: '60px auto 0 auto',
        }}
      >
        <div
          style={{
            background: 'rgba(36, 40, 59, 0.97)',
            borderRadius: 32,
            boxShadow: '0 8px 32px #00eaff33, 0 1.5px 8px #181c2f77',
            padding: '2.7rem 2.7rem 2.2rem 2.7rem',
            maxWidth: 480,
            width: '100%',
            textAlign: 'center',
            border: '2.5px solid #00eaff',
            backdropFilter: 'blur(8px)',
            position: 'relative',
            minWidth: 320,
            flexGrow: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >
          <ReverseQueue onBack={onBack} />
        </div>
        <div
          style={{
            background: 'rgba(36, 40, 59, 0.97)',
            borderRadius: 32,
            boxShadow: '0 8px 32px #00eaff33, 0 1.5px 8px #181c2f77',
            padding: '2.7rem 2.7rem 2.2rem 2.7rem',
            maxWidth: 480,
            width: '100%',
            textAlign: 'center',
            border: '2.5px solid #00eaff',
            backdropFilter: 'blur(8px)',
            position: 'relative',
            minWidth: 320,
            flexGrow: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >
          <CircularQueueDemo onBack={onBack} />
        </div>
      </div>
    </div>
  );
}

// ReverseQueue demo as its own component
function ReverseQueue({ onBack }) {
  const [input, setInput] = useState('');
  const [queue, setQueue] = useState([]);
  const [stack, setStack] = useState([]);
  const [output, setOutput] = useState([]);
  const [step, setStep] = useState(0);
  const [phase, setPhase] = useState('enqueue'); // 'enqueue', 'stack', 'dequeue'

  function nextStep() {
    if (phase === 'enqueue' && step < input.length) {
      setQueue([...queue, input[step]]);
      setStep(step + 1);
      if (step + 1 === input.length) {
        setPhase('stack');
        setStep(0);
      }
    } else if (phase === 'stack' && queue.length > 0) {
      setStack([queue[0], ...stack]);
      setQueue(queue.slice(1));
      if (queue.length === 1) {
        setPhase('dequeue');
      }
    } else if (phase === 'dequeue' && stack.length > 0) {
      setOutput([...output, stack[0]]);
      setStack(stack.slice(1));
    }
  }

  function reset() {
    setQueue([]);
    setStack([]);
    setOutput([]);
    setStep(0);
    setPhase('enqueue');
  }

  return (
    <div>
      <h3 style={{ color: '#00eaff', fontWeight: 800, fontSize: '1.35rem', marginBottom: 12, letterSpacing: 1 }}>Reverse a Queue using Stack</h3>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginBottom: 16 }}>
        <input value={input} onChange={e => setInput(e.target.value)} style={{ fontSize: '1.1rem', borderRadius: 8, border: '2px solid #00eaff', padding: '6px 14px', background: 'rgba(255,255,255,0.13)', color: '#fff', fontWeight: 600, outline: 'none', minWidth: 90 }} />
        <FunButton style={{ background: 'linear-gradient(90deg,#ffb347,#ff416c)', color: '#fff', minWidth: 80 }} onClick={reset}>Reset</FunButton>
      </div>
      <div style={{ margin: '1rem 0' }}>
        <FunButton style={{ minWidth: 120 }} onClick={nextStep} disabled={phase === 'dequeue' && stack.length === 0}>Next Step</FunButton>
      </div>
      <div style={{ margin: '1rem 0', fontSize: '1.1rem', color: '#b8c1ec' }}>Output: <b style={{ color: '#00eaff' }}>{output.join('')}</b></div>
      <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', minHeight: '60px', margin: '1rem 0', background: 'rgba(24,28,47,0.7)', borderRadius: 14, boxShadow: '0 2px 12px #00eaff33', padding: '1rem 0.5rem', border: '1.5px solid #00eaff55' }}>
        {queue.map((ch, idx) => (
          <div key={idx} style={{ width: '60px', height: '36px', background: 'linear-gradient(90deg, #ffb347 0%, #ff416c 100%)', color: '#fff', border: '2px solid #00eaff', borderRadius: '10px', margin: '2px 0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', fontWeight: 'bold', boxShadow: '0 2px 8px #00eaff33', transition: 'all 0.3s', letterSpacing: 1 }}>{ch}</div>
        ))}
      </div>
      <div style={{ margin: '1rem 0', fontSize: '1rem', color: '#b8c1ec' }}>Queue → Stack → Output</div>
      <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', minHeight: '60px', margin: '1rem 0', background: 'rgba(24,28,47,0.7)', borderRadius: 14, boxShadow: '0 2px 12px #00eaff33', padding: '1rem 0.5rem', border: '1.5px solid #00eaff55' }}>
        {stack.map((ch, idx) => (
          <div key={idx} style={{ width: '60px', height: '36px', background: 'linear-gradient(90deg, #61dafb 0%, #7f53ac 100%)', color: '#fff', border: '2px solid #00eaff', borderRadius: '10px', margin: '2px 0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', fontWeight: 'bold', boxShadow: '0 2px 8px #00eaff33', transition: 'all 0.3s', letterSpacing: 1 }}>{ch}</div>
        ))}
      </div>
      <FunButton style={{ marginTop: 8, background: 'linear-gradient(90deg,#fff,#00eaff)', color: '#181c2f', border: '2px solid #00eaff', minWidth: 120 }} onClick={onBack}>⬅️ Back to Questions</FunButton>
    </div>
  );
}

function CircularQueueDemo({ onBack }) {
  const [size, setSize] = useState(5);
  const [queue, setQueue] = useState(Array(5).fill(null));
  const [front, setFront] = useState(0);
  const [rear, setRear] = useState(0);
  const [input, setInput] = useState('');
  const [message, setMessage] = useState('');
  const [count, setCount] = useState(0);

  function enqueue() {
    if (count === size) {
      setMessage('Queue is full!');
      return;
    }
    if (!input) {
      setMessage('Enter a value!');
      return;
    }
    const newQueue = [...queue];
    newQueue[rear] = input;
    setQueue(newQueue);
    setRear((rear + 1) % size);
    setCount(count + 1);
    setInput('');
    setMessage('Enqueued!');
  }

  function dequeue() {
    if (count === 0) {
      setMessage('Queue is empty!');
      return;
    }
    const newQueue = [...queue];
    newQueue[front] = null;
    setQueue(newQueue);
    setFront((front + 1) % size);
    setCount(count - 1);
    setMessage('Dequeued!');
  }

  function reset() {
    setQueue(Array(size).fill(null));
    setFront(0);
    setRear(0);
    setCount(0);
    setMessage('');
    setInput('');
  }

  return (
    <div>
      <h3 style={{ color: '#00eaff', fontWeight: 800, fontSize: '1.35rem', marginBottom: 12, letterSpacing: 1 }}>Circular Queue Demo</h3>
      <div
        style={{
          margin: '1rem 0',
          display: 'flex',
          flexWrap: 'wrap',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 12,
          width: '100%',
        }}
      >
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          style={{
            fontSize: '1.1rem',
            borderRadius: 8,
            border: '2px solid #00eaff',
            padding: '6px 14px',
            background: 'rgba(255,255,255,0.13)',
            color: '#fff',
            fontWeight: 600,
            outline: 'none',
            minWidth: 90,
            flex: '1 1 120px',
            marginRight: 0,
            maxWidth: 160,
          }}
          placeholder="Value"
        />
        <FunButton style={{ background: 'linear-gradient(90deg,#ffb347,#ff416c)', color: '#fff', minWidth: 80, flex: '1 1 80px' }} onClick={enqueue}>Enqueue</FunButton>
        <FunButton style={{ background: 'linear-gradient(90deg,#7f53ac,#00eaff)', color: '#fff', minWidth: 80, flex: '1 1 80px' }} onClick={dequeue}>Dequeue</FunButton>
        <FunButton style={{ background: 'linear-gradient(90deg,#fff,#00eaff)', color: '#181c2f', border: '2px solid #00eaff', minWidth: 80, flex: '1 1 80px' }} onClick={reset}>Reset</FunButton>
      </div>
      <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', minHeight: '60px', margin: '1rem 0', background: 'rgba(24,28,47,0.7)', borderRadius: 14, boxShadow: '0 2px 12px #00eaff33', padding: '1rem 0.5rem', border: '1.5px solid #00eaff55' }}>
        {queue.map((item, idx) => (
          <div key={idx} style={{ width: '60px', height: '36px', background: item ? 'linear-gradient(90deg, #ffb347 0%, #ff416c 100%)' : '#eee', color: '#fff', border: '2px solid #00eaff', borderRadius: '10px', margin: '2px 0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', fontWeight: 'bold', boxShadow: '0 2px 8px #00eaff33', transition: 'all 0.3s', position: 'relative', letterSpacing: 1 }}>
            {item}
            {front === idx && count > 0 && <span style={{ position: 'absolute', top: '-18px', left: '0', fontSize: '0.8rem', color: '#00eaff' }}>Front</span>}
            {rear === idx && count > 0 && <span style={{ position: 'absolute', bottom: '-18px', left: '0', fontSize: '0.8rem', color: '#ffb347' }}>Rear</span>}
          </div>
        ))}
      </div>
      <div style={{ color: '#b8c1ec', fontSize: '1rem', marginBottom: '1rem' }}>{message}</div>
      <FunButton style={{ marginTop: 8, background: 'linear-gradient(90deg,#fff,#00eaff)', color: '#181c2f', border: '2px solid #00eaff', minWidth: 120 }} onClick={onBack}>⬅️ Back to Questions</FunButton>
    </div>
  );
}

function CustomQueue({ onBack }) {
  // Reuse QueueVisualizer for custom play
  const QueueVisualizer = require('./QueueVisualizer').default;
  return <QueueVisualizer onBack={onBack} />;
}
// Challenge card button style
const challengeBtnStyle = {
  background: 'rgba(24,28,47,0.7)',
  border: '2px solid #00eaff',
  borderRadius: 16,
  boxShadow: '0 2px 12px #00eaff33',
  padding: '1.1rem 1.2rem',
  width: '100%',
  maxWidth: 340,
  textAlign: 'left',
  cursor: 'pointer',
  transition: 'all 0.2s',
  outline: 'none',
  margin: 0,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: 2,
};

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
