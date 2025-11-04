import { useState, useEffect } from "react";
import { PokemonService } from "../services/PokemonService";
import { Pokemon } from "../models/Pokemon";

export const usePokemonDetailsViewModel = (url: string) => {
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadDetails = async () => {
      try {
        const data = await PokemonService.getPokemonDetails(url);
        setPokemon(data);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };
    loadDetails();
  }, [url]);

  return { pokemon, loading, error };
};
