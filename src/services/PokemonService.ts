import axios from "axios";
import { Pokemon, PokemonListResponse } from "../models/Pokemon";

const BASE_URL = "https://pokeapi.co/api/v2/pokemon/";

export const PokemonService = {
  async getPokemonList(
    url: string = `${BASE_URL}?offset=0&limit=20`
  ): Promise<PokemonListResponse> {
    try {
      const response = await axios.get<PokemonListResponse>(url);
      return response.data;
    } catch (error) {
      throw new Error("Falha ao buscar lista de Pokémon");
    }
  },

  async getPokemonDetails(url: string): Promise<Pokemon> {
    try {
      const response = await axios.get<Pokemon>(url);
      return response.data;
    } catch (error) {
      throw new Error("Falha ao buscar detalhes do Pokémon");
    }
  },
};
