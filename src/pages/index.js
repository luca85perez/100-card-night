import React, { useMemo, useState, useCallback } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShuffle, faArrowRotateLeft, faWandMagicSparkles } from '@fortawesome/free-solid-svg-icons';

import Layout from '../components/Layout';
import PlayerRegistration from '../components/PlayerRegistration';
import PodBoard from '../components/PodBoard';
import RoundHistory from '../components/RoundHistory';
import ConfirmModal from '../components/ConfirmModal';
import useLocalStorage from '../hooks/useLocalStorage';
import { generatePods, registerPodsInHistory } from '../utils/podLogic';

export default function IndexPage() {
  const [players, setPlayers, resetPlayers] = useLocalStorage('cardnight_players', []);
  const [rounds, setRounds, resetRounds] = useLocalStorage('cardnight_rounds', []);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [notice, setNotice] = useState('');

  const gameStarted = rounds.length > 0;
  const currentRound = rounds[rounds.length - 1] || null;

  // Recalcula o Set de pares que já jogaram juntos a partir do histórico salvo
  const pairHistorySet = useMemo(() => {
    let set = new Set();
    rounds.forEach((entry) => {
      set = registerPodsInHistory(entry.pods, set);
    });
    return set;
  }, [rounds]);

  const addPlayer = useCallback(
    (name) => {
      const newPlayer = { id: crypto.randomUUID(), name };
      setPlayers((prev) => [...prev, newPlayer]);
    },
    [setPlayers]
  );

  const removePlayer = useCallback(
    (id) => {
      setPlayers((prev) => prev.filter((p) => p.id !== id));
    },
    [setPlayers]
  );

  const handleGeneratePods = useCallback(() => {
    setNotice('');
    if (players.length < 3) {
      setNotice('Cadastre pelo menos 3 jogadores para gerar um pod.');
      return;
    }

    const result = generatePods(players, pairHistorySet);
    if (!result || !result.pods) {
      setNotice('Não foi possível gerar pods com os jogadores atuais.');
      return;
    }

    const nextRoundNumber = rounds.length + 1;
    setRounds((prev) => [
      ...prev,
      { round: nextRoundNumber, pods: result.pods, repeatedMatchups: result.repeatedMatchups },
    ]);
  }, [players, pairHistorySet, rounds.length, setRounds]);

  const handleResetConfirmed = useCallback(() => {
    resetPlayers();
    resetRounds();
    setConfirmOpen(false);
    setNotice('');
  }, [resetPlayers, resetRounds]);

  return (
    <Layout>
      <PlayerRegistration
        players={players}
        onAddPlayer={addPlayer}
        onRemovePlayer={removePlayer}
        disabled={gameStarted}
      />

      <div className="mt-6 flex flex-col sm:flex-row gap-3">
        <button
          type="button"
          onClick={handleGeneratePods}
          className="flex-1 inline-flex items-center justify-center gap-2 bg-brass-500 hover:bg-brass-400 text-night-950 font-semibold px-5 py-3 rounded-xl shadow-glow transition-colors"
        >
          <FontAwesomeIcon icon={gameStarted ? faShuffle : faWandMagicSparkles} />
          {gameStarted ? 'Gerar próximos pods' : 'Gerar pods iniciais'}
        </button>

        {gameStarted && (
          <button
            type="button"
            onClick={() => setConfirmOpen(true)}
            className="inline-flex items-center justify-center gap-2 border border-night-600 hover:bg-night-700 text-parchment px-5 py-3 rounded-xl transition-colors"
          >
            <FontAwesomeIcon icon={faArrowRotateLeft} />
            Resetar jogatina
          </button>
        )}
      </div>

      {notice && <p className="mt-3 text-sm text-mana-r">{notice}</p>}

      {currentRound && (
        <PodBoard
          round={currentRound.round}
          pods={currentRound.pods}
          repeatedMatchups={currentRound.repeatedMatchups}
        />
      )}

      <RoundHistory rounds={rounds} />

      <ConfirmModal
        open={confirmOpen}
        title="Resetar a jogatina?"
        description="Isso vai apagar todos os jogadores cadastrados e o histórico de pods deste dia. Essa ação não pode ser desfeita."
        onConfirm={handleResetConfirmed}
        onCancel={() => setConfirmOpen(false)}
      />
    </Layout>
  );
}

export function Head() {
  return (
    <>
      <title>The 100-Card Night — Pod Generator</title>
      <meta
        name="description"
        content="Gere pods de Commander (EDH) sem repetir confrontos na sua jogatina."
      />
    </>
  );
}
