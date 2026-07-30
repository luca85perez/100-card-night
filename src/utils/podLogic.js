/**
 * Lógica pura de geração de pods para o Commander Night.
 * Sem dependências de React — fácil de testar isoladamente.
 */

// Gera uma chave única e ordenada para um par de jogadores (usada no histórico de confrontos)
export function pairKey(idA, idB) {
  return [idA, idB].sort().join('::');
}

// Embaralha um array (Fisher-Yates) sem mutar o original
export function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Decide o tamanho de cada pod para N jogadores.
 * Regra: pods de 4, permitindo pods de 3 quando o total é ímpar
 * (ou quando 4 não "fecha" a divisão perfeitamente).
 */
export function computeGroupSizes(n) {
  if (n < 3) return null; // não há jogadores suficientes para um pod

  const remainder = n % 4;
  const groups = [];
  let fours = Math.floor(n / 4);

  if (remainder === 0) {
    for (let i = 0; i < fours; i += 1) groups.push(4);
  } else if (remainder === 1) {
    if (fours >= 2) {
      // troca dois pods de 4 (+1 sobrando) por três pods de 3 → 4+4+1 = 3+3+3
      fours -= 2;
      for (let i = 0; i < fours; i += 1) groups.push(4);
      groups.push(3, 3, 3);
    } else {
      // caso raro (ex.: 5 jogadores): não dá para dividir só em 3s e 4s,
      // mantemos um único pod maior como exceção controlada
      groups.push(n);
    }
  } else if (remainder === 2) {
    if (fours >= 1) {
      fours -= 1;
      for (let i = 0; i < fours; i += 1) groups.push(4);
      groups.push(3, 3);
    } else {
      groups.push(n); // ex.: 2 jogadores (já barrado por n < 3, mas mantido por segurança)
    }
  } else if (remainder === 3) {
    for (let i = 0; i < fours; i += 1) groups.push(4);
    groups.push(3);
  }

  return groups;
}

// Conta quantos pares dentro de um pod já se enfrentaram antes (quanto menor, melhor)
function countRepeatsInPod(pod, pairHistorySet) {
  let repeats = 0;
  for (let i = 0; i < pod.length; i += 1) {
    for (let j = i + 1; j < pod.length; j += 1) {
      if (pairHistorySet.has(pairKey(pod[i].id, pod[j].id))) {
        repeats += 1;
      }
    }
  }
  return repeats;
}

/**
 * Gera os pods do round tentando minimizar (idealmente zerar) confrontos repetidos.
 * Estratégia: busca aleatória com múltiplas tentativas, mantendo o melhor resultado.
 * Isso é suficiente para grupos de mesa (dezenas de jogadores) sem precisar de
 * um solver combinatório complexo.
 */
export function generatePods(players, pairHistorySet, attempts = 400) {
  const groupSizes = computeGroupSizes(players.length);
  if (!groupSizes) return null;

  let best = null;
  let bestScore = Infinity;

  for (let attempt = 0; attempt < attempts; attempt += 1) {
    const shuffled = shuffleArray(players);
    const pods = [];
    let cursor = 0;
    for (const size of groupSizes) {
      pods.push(shuffled.slice(cursor, cursor + size));
      cursor += size;
    }

    const score = pods.reduce((acc, pod) => acc + countRepeatsInPod(pod, pairHistorySet), 0);

    if (score < bestScore) {
      bestScore = score;
      best = pods;
      if (score === 0) break; // já achamos uma combinação perfeita, não precisa continuar
    }
  }

  return { pods: best, repeatedMatchups: bestScore };
}

// Atualiza o Set de histórico de confrontos com os pares de um novo round
export function registerPodsInHistory(pods, pairHistorySet) {
  const updated = new Set(pairHistorySet);
  pods.forEach((pod) => {
    for (let i = 0; i < pod.length; i += 1) {
      for (let j = i + 1; j < pod.length; j += 1) {
        updated.add(pairKey(pod[i].id, pod[j].id));
      }
    }
  });
  return updated;
}
