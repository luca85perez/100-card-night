import React from 'react';

// Cores aproximadas das cinco magias de Magic: The Gathering (W U B R G)
const COLORS = {
  w: '#F8F6D8',
  u: '#4FA6DE',
  b: '#8B7FA8',
  r: '#E8654B',
  g: '#4F9A6A',
};

const LETTERS = {
  w: 'W',
  u: 'U',
  b: 'B',
  r: 'R',
  g: 'G',
};

// Pip circular estilo símbolo de mana — puramente decorativo, reforça o tema do jogo
export default function ManaIcon({ color = 'w', size = 20, className = '' }) {
  const fill = COLORS[color] || COLORS.w;
  const letter = LETTERS[color] || 'W';

  return (
    <span
      className={`inline-flex items-center justify-center rounded-full border border-night-950/40 shadow-sm font-bold ${className}`}
      style={{
        width: size,
        height: size,
        backgroundColor: fill,
        color: '#1A1724',
        fontSize: size * 0.55,
        lineHeight: 1,
      }}
      aria-hidden="true"
    >
      {letter}
    </span>
  );
}
