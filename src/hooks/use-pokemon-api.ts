import { useCallback, useEffect, useState } from "react";
import type { Pokemon } from "@/types/pokemon";

const MAX_POKEMON = 1025;
const MIN_POKEMON = 1;

export function usePokemonApi(initialId = 1) {
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [currentId, setCurrentId] = useState(initialId);

  const fetchPokemon = useCallback(async (idOrName: string | number) => {
    setLoading(true);
    setError(false);
    try {
      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${idOrName}`
      );
      if (!response.ok) {
        throw new Error("not found");
      }
      const data = (await response.json()) as Pokemon;
      setPokemon(data);
      setCurrentId(data.id);
    } catch {
      setPokemon(null);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  const next = useCallback(() => {
    if (currentId < MAX_POKEMON) {
      fetchPokemon(currentId + 1);
    }
  }, [currentId, fetchPokemon]);

  const prev = useCallback(() => {
    if (currentId > MIN_POKEMON) {
      fetchPokemon(currentId - 1);
    }
  }, [currentId, fetchPokemon]);

  useEffect(() => {
    fetchPokemon(initialId);
  }, [initialId, fetchPokemon]);

  return { pokemon, loading, error, fetchPokemon, next, prev };
}
