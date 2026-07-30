import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDiceD20, faTriangleExclamation } from '@fortawesome/free-solid-svg-icons';
import ManaIcon from './ManaIcon';

const PIP_CYCLE = ['w', 'u', 'b', 'r', 'g'];

export default function PodBoard({ round, pods, repeatedMatchups }) {
  if (!pods) return null;

  return (
    <section className="mt-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display text-lg sm:text-xl font-semibold flex items-center gap-2">
          <FontAwesomeIcon icon={faDiceD20} className="text-brass-500" />
          Round {round}
        </h2>
        {repeatedMatchups > 0 && (
          <span className="flex items-center gap-1.5 text-xs text-mana-r bg-mana-r/10 px-2.5 py-1 rounded-full">
            <FontAwesomeIcon icon={faTriangleExclamation} />
            {repeatedMatchups} confronto(s) repetido(s)
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {pods.map((pod, i) => (
          <article
            key={i}
            className="frame-border bg-night-800/60 shadow-card p-4 sm:p-5 flex flex-col gap-3"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-widest text-brass-400">
                Pod {i + 1}
              </span>
              <ManaIcon color={PIP_CYCLE[i % PIP_CYCLE.length]} size={18} />
            </div>
            <ul className="flex flex-col gap-2">
              {pod.map((player) => (
                <li
                  key={player.id}
                  className="bg-night-900/70 border border-night-600 rounded-lg px-3 py-2 text-sm sm:text-base"
                >
                  {player.name}
                </li>
              ))}
            </ul>
            <span className="text-[11px] text-night-600 font-mono mt-auto pt-1">
              {pod.length} jogador{pod.length !== 1 ? 'es' : ''}
            </span>
          </article>
        ))}
      </div>
    </section>
  );
}
