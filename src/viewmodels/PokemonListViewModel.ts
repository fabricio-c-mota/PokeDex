import { useState, useEffect } from "react";
import { PokemonService } from "../services/PokemonService";
import {
  PokemonListItem,
  PokemonListResponse,
} from "../models/Pokemon";

interface PokemonWithImage extends PokemonListItem {
  image: string;
}

export const usePokemonListViewModel = () => {
  const [pokemons, setPokemons] = useState<PokemonWithImage[]>([]);
  const [nextUrl, setNextUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const loadPokemons = async (url?: string) => {
    if (loading) return;
    setLoading(true);
    try {
      const response: PokemonListResponse = await PokemonService.getPokemonList(
        url
      );
      const detailsPromises = response.results.map((item) =>
        PokemonService.getPokemonDetails(item.url)
      );
      const details = await Promise.all(detailsPromises);
      const newPokemons: PokemonWithImage[] = response.results.map(
        (item, index) => ({
          ...item,
          image: details[index].sprites.front_default,
        })
      );
      setPokemons((prev) => [...prev, ...newPokemons]);
      setNextUrl(response.next);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPokemons();
  }, []);

  return { pokemons, loading, error, nextUrl, loadPokemons };
};
