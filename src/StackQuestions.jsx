import React, { useState } from 'react';

const questions = [
  {
    key: 'reverse',
    label: 'Reverse a String',
    description: 'See how a stack can reverse a string step by step.'
  },
  {
    key: 'palindrome',
    label: 'Check Palindrome',
    description: 'Check if a string is a palindrome using a stack.'
  }
];

export default function StackQuestions({ onBack }) {
  // Only show the demos directly, no challenge selection
  return (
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
        <ReverseStringStack onBack={onBack} />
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
        <PalindromeStack onBack={onBack} />
      </div>
    </div>
  );
}

function ReverseStringStack({ onBack }) {
  const [input, setInput] = useState('hello');
  const [stack, setStack] = useState([]);
  const [output, setOutput] = useState('');
  const [step, setStep] = useState(0);

  function nextStep() {
    if (step < input.length) {
      setStack([...stack, input[step]]);
      setStep(step + 1);
    } else if (stack.length > 0) {
      setOutput(output + stack[stack.length - 1]);
      setStack(stack.slice(0, -1));
    }
  }

  function reset() {
    setStack([]);
    setOutput('');
    setStep(0);
  }

  return (
    <div style={{ marginTop: 18 }}>
      <h3 style={{ color: '#00eaff', fontWeight: 800, fontSize: '1.35rem', marginBottom: 12, letterSpacing: 1 }}>Reverse a String with Stack</h3>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginBottom: 16 }}>
        <input value={input} onChange={e => setInput(e.target.value)} style={{ fontSize: '1.1rem', borderRadius: 8, border: '2px solid #00eaff', padding: '6px 14px', background: 'rgba(255,255,255,0.13)', color: '#fff', fontWeight: 600, outline: 'none', minWidth: 90 }} />
        <FunButton style={{ background: 'linear-gradient(90deg,#ffb347,#ff416c)', color: '#fff', minWidth: 80 }} onClick={reset}>Reset</FunButton>
      </div>
      <div style={{ margin: '1rem 0' }}>
        <FunButton style={{ minWidth: 120 }} onClick={nextStep} disabled={step > input.length && stack.length === 0}>Next Step</FunButton>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column-reverse', alignItems: 'center', minHeight: '120px', margin: '1rem 0', background: 'rgba(24,28,47,0.7)', borderRadius: 14, boxShadow: '0 2px 12px #00eaff33', padding: '1rem 0.5rem', border: '1.5px solid #00eaff55' }}>
        {stack.length === 0 && <div style={{ color: '#bbb', fontWeight: 700, fontSize: '1.1rem', letterSpacing: 1 }}>Stack is empty</div>}
        {stack.map((ch, idx) => (
          <div key={idx} style={{ width: '60px', height: '36px', background: 'linear-gradient(90deg, #00eaff 0%, #7f53ac 100%)', color: '#fff', border: '2px solid #00eaff', borderRadius: '10px', margin: '2px 0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', fontWeight: 'bold', boxShadow: '0 2px 8px #00eaff33', transition: 'all 0.3s', letterSpacing: 1 }}>{ch}</div>
        ))}
      </div>
      <div style={{ margin: '1rem 0', fontSize: '1.1rem', color: '#b8c1ec' }}>Output: <b style={{ color: '#00eaff' }}>{output}</b></div>
      <FunButton style={{ marginTop: 8, background: 'linear-gradient(90deg,#fff,#00eaff)', color: '#181c2f', border: '2px solid #00eaff', minWidth: 120 }} onClick={onBack}>⬅️ Back to Questions</FunButton>
    </div>
  );
}

function PalindromeStack({ onBack }) {
  const [input, setInput] = useState('madam');
  const [isPalindrome, setIsPalindrome] = useState(null);
  const [checked, setChecked] = useState(false);

  function checkPalindrome() {
    const stack = [];
    for (let ch of input) stack.push(ch);
    let reversed = '';
    while (stack.length) reversed += stack.pop();
    setIsPalindrome(reversed === input);
    setChecked(true);
  }

  function reset() {
    setChecked(false);
    setIsPalindrome(null);
  }

  return (
    <div style={{ marginTop: 18 }}>
      <h3 style={{ color: '#00eaff', fontWeight: 800, fontSize: '1.35rem', marginBottom: 12, letterSpacing: 1 }}>Check Palindrome with Stack</h3>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginBottom: 16 }}>
        <input value={input} onChange={e => setInput(e.target.value)} style={{ fontSize: '1.1rem', borderRadius: 8, border: '2px solid #00eaff', padding: '6px 14px', background: 'rgba(255,255,255,0.13)', color: '#fff', fontWeight: 600, outline: 'none', minWidth: 90 }} />
        <FunButton style={{ background: 'linear-gradient(90deg,#ffb347,#ff416c)', color: '#fff', minWidth: 80 }} onClick={reset}>Reset</FunButton>
      </div>
      <div style={{ margin: '1rem 0' }}>
        <FunButton style={{ minWidth: 120 }} onClick={checkPalindrome}>Check</FunButton>
      </div>
      {checked && (
        <div style={{ fontSize: '1.2rem', color: isPalindrome ? '#00eaff' : '#ff416c', fontWeight: 'bold', margin: '1rem 0', textShadow: isPalindrome ? '0 1px 8px #00eaff55' : '0 1px 8px #ff416c55' }}>
          {isPalindrome ? 'Palindrome!' : 'Not a palindrome!'}
        </div>
      )}
      <FunButton style={{ marginTop: 8, background: 'linear-gradient(90deg,#fff,#00eaff)', color: '#181c2f', border: '2px solid #00eaff', minWidth: 120 }} onClick={onBack}>⬅️ Back to Questions</FunButton>
    </div>
  );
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

// FunButton imported from StackVisualizer.jsx or redefine if needed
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

function CustomStack({ onBack }) {
  // Reuse StackVisualizer for custom play
  const StackVisualizer = require('./StackVisualizer').default;
  return <StackVisualizer onBack={onBack} />;
}
