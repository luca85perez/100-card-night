import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUserPlus, faXmark, faUsers } from '@fortawesome/free-solid-svg-icons';

export default function PlayerRegistration({ players, onAddPlayer, onRemovePlayer, disabled }) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = name.trim();

    if (!trimmed) {
      setError('Digite um nome para o jogador.');
      return;
    }
    const alreadyExists = players.some((p) => p.name.toLowerCase() === trimmed.toLowerCase());
    if (alreadyExists) {
      setError('Esse jogador já está na lista.');
      return;
    }

    onAddPlayer(trimmed);
    setName('');
    setError('');
  }

  return (
    <section className="frame-border bg-night-800/60 shadow-card p-4 sm:p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display text-lg sm:text-xl font-semibold flex items-center gap-2">
          <FontAwesomeIcon icon={faUsers} className="text-brass-500" />
          Jogadores
        </h2>
        <span className="font-mono text-sm text-brass-400 bg-night-900/70 px-2.5 py-1 rounded-full">
          {players.length}
        </span>
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
        <input
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (error) setError('');
          }}
          placeholder="Nome do jogador"
          disabled={disabled}
          className="flex-1 min-w-0 bg-night-900 border border-night-600 rounded-lg px-3 py-2.5 text-sm sm:text-base placeholder:text-night-600 focus:outline-none focus:ring-2 focus:ring-brass-500/70 disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={disabled}
          className="shrink-0 inline-flex items-center gap-2 bg-brass-500 hover:bg-brass-400 disabled:opacity-50 disabled:hover:bg-brass-500 text-night-950 font-semibold px-3.5 sm:px-4 py-2.5 rounded-lg transition-colors"
        >
          <FontAwesomeIcon icon={faUserPlus} />
          <span className="hidden sm:inline">Adicionar</span>
        </button>
      </form>

      {error && <p className="text-sm text-mana-r mb-3">{error}</p>}

      {players.length === 0 ? (
        <p className="text-sm text-night-600 italic">
          Nenhum jogador cadastrado ainda. Adicione o primeiro acima.
        </p>
      ) : (
        <ul className="flex flex-wrap gap-2">
          {players.map((p) => (
            <li
              key={p.id}
              className="group flex items-center gap-2 bg-night-900/80 border border-night-600 rounded-full pl-3 pr-2 py-1.5 text-sm"
            >
              <span>{p.name}</span>
              <button
                type="button"
                onClick={() => onRemovePlayer(p.id)}
                disabled={disabled}
                aria-label={`Remover ${p.name}`}
                className="w-5 h-5 flex items-center justify-center rounded-full text-night-600 hover:text-mana-r hover:bg-mana-r/10 disabled:opacity-30 transition-colors"
              >
                <FontAwesomeIcon icon={faXmark} size="xs" />
              </button>
            </li>
          ))}
        </ul>
      )}

      {disabled && (
        <p className="text-xs text-night-600 mt-3">
          A lista de jogadores fica travada depois que a jogatina começa. Resete a jogatina para
          editar.
        </p>
      )}
    </section>
  );
}
