import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faClockRotateLeft, faChevronDown, faChevronUp } from '@fortawesome/free-solid-svg-icons';

export default function RoundHistory({ rounds }) {
  const [open, setOpen] = useState(false);

  // Só mostra rounds anteriores ao atual (o atual já aparece no PodBoard)
  const previousRounds = rounds.slice(0, -1);

  if (previousRounds.length === 0) return null;

  return (
    <section className="mt-8">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between bg-night-800/60 border border-night-600 rounded-xl px-4 py-3 text-sm font-medium hover:bg-night-800 transition-colors"
      >
        <span className="flex items-center gap-2">
          <FontAwesomeIcon icon={faClockRotateLeft} className="text-brass-500" />
          Histórico de rounds ({previousRounds.length})
        </span>
        <FontAwesomeIcon icon={open ? faChevronUp : faChevronDown} className="text-night-600" />
      </button>

      {open && (
        <div className="mt-3 flex flex-col gap-4">
          {previousRounds
            .slice()
            .reverse()
            .map((entry) => (
              <div key={entry.round} className="bg-night-800/40 border border-night-700 rounded-xl p-4">
                <h3 className="font-mono text-xs uppercase tracking-widest text-brass-400 mb-2">
                  Round {entry.round}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {entry.pods.map((pod, i) => (
                    <div key={i} className="text-sm bg-night-900/50 rounded-lg px-3 py-2">
                      <span className="text-night-600 font-mono text-[11px] mr-1.5">
                        Pod {i + 1}:
                      </span>
                      {pod.map((p) => p.name).join(', ')}
                    </div>
                  ))}
                </div>
              </div>
            ))}
        </div>
      )}
    </section>
  );
}
