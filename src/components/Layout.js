import React from 'react';
import ManaIcon from './ManaIcon';

export default function Layout({ children }) {
  const pips = ['w', 'u', 'b', 'r', 'g'];

  return (
    <div className="min-h-screen playmat-texture">
      <header className="border-b border-night-700/60 bg-night-900/70 backdrop-blur sticky top-0 z-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex -space-x-1.5">
              {pips.map((p) => (
                <ManaIcon key={p} color={p} size={18} />
              ))}
            </div>
            <div>
              <h1 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-parchment">
                The 100-Card Night
              </h1>
              <p className="text-[11px] sm:text-xs text-brass-400/80 font-mono uppercase tracking-widest">
                Pod Generator · Commander (EDH)
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10">{children}</main>

      <footer className="max-w-5xl mx-auto px-4 sm:px-6 pb-10 pt-4 text-center text-xs text-night-600 font-mono">
        Os dados ficam salvos e persistem apenas neste navegador.
      </footer>
    </div>
  );
}
