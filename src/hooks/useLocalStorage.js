import { useState, useEffect, useCallback } from 'react';

/**
 * Hook de estado sincronizado com localStorage.
 * Cuida do caso de SSR do Gatsby (window indisponível durante o build).
 */
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(initialValue);
  const [hydrated, setHydrated] = useState(false);

  // Lê o valor salvo apenas no cliente, após a primeira renderização
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw !== null) setValue(JSON.parse(raw));
    } catch (err) {
      console.warn(`Não foi possível ler "${key}" do localStorage`, err);
    } finally {
      setHydrated(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  // Persiste toda alteração de estado (já hidratado) de volta no localStorage
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      console.warn(`Não foi possível salvar "${key}" no localStorage`, err);
    }
  }, [key, value, hydrated]);

  const remove = useCallback(() => {
    try {
      window.localStorage.removeItem(key);
    } catch (err) {
      console.warn(`Não foi possível remover "${key}" do localStorage`, err);
    }
    setValue(initialValue);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return [value, setValue, remove, hydrated];
}
