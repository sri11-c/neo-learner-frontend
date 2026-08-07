'use client';

import React from 'react';

export default function FloatingLanguages() {
  const characters = [
    { text: 'தமிழ்', top: '15%', left: '8%', delay: '0s', size: 'text-5xl md:text-7xl' },
    { text: 'ह', top: '22%', right: '10%', delay: '2s', size: 'text-6xl' },
    { text: 'あ', top: '45%', left: '12%', delay: '4s', size: 'text-5xl' },
    { text: 'العربية', top: '65%', right: '8%', delay: '1s', size: 'text-5xl md:text-6xl' },
    { text: '한국', bottom: '20%', left: '15%', delay: '3s', size: 'text-5xl' },
    { text: 'Ε', bottom: '15%', right: '20%', delay: '5s', size: 'text-4xl' },
    { text: 'অ', top: '8%', left: '40%', delay: '6s', size: 'text-5xl' },
    { text: 'ก', bottom: '25%', right: '40%', delay: '7s', size: 'text-5xl' },
    { text: 'A', top: '55%', right: '45%', delay: '1.5s', size: 'text-4xl' },
    { text: 'B', bottom: '40%', left: '5%', delay: '3.5s', size: 'text-3xl' },
    { text: 'C', top: '35%', right: '25%', delay: '2.5s', size: 'text-4xl' }
  ];

  return (
    <div className="floating-char-container">
      {characters.map((fc, i) => (
        <span
          key={i}
          className={`floating-char ${fc.size}`}
          style={{ 
            top: fc.top, 
            left: fc.left, 
            right: fc.right, 
            bottom: fc.bottom, 
            animationDelay: fc.delay 
          }}
        >
          {fc.text}
        </span>
      ))}
    </div>
  );
}
