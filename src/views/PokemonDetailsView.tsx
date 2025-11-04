import React from "react";
import {
  Text,
  Image,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { usePokemonDetailsViewModel } from "../viewmodels/PokemonDetailsViewModel";
import { RouteProp, useRoute } from "@react-navigation/native";
import { RootStackParamList } from "../navigation/AppNavigator";

type DetailsRouteProp = RouteProp<RootStackParamList, "Details">;

const PokemonDetailsView: React.FC = () => {
  const route = useRoute<DetailsRouteProp>();
  const { url } = route.params;
  const { pokemon, loading, error } = usePokemonDetailsViewModel(url);

  if (loading)
    return (
      <ActivityIndicator size="large" color="#0000ff" style={styles.center} />
    );
  if (error) return <Text style={styles.error}>Erro: {error}</Text>;
  if (!pokemon) return null;

  return (
    <ScrollView style={styles.container}>
      <Image
        source={{ uri: pokemon.sprites.front_default }}
        style={styles.image}
        accessibilityLabel={`Imagem de ${pokemon.name}`}
      />
      <Text style={styles.name}>
        {pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}
      </Text>
      <Text>Altura: {pokemon.height / 10} m</Text>
      <Text>Peso: {pokemon.weight / 10} kg</Text>
      <Text>Tipos: {pokemon.types.map((t) => t.type.name).join(", ")}</Text>
      <Text>
        Habilidades: {pokemon.abilities.map((a) => a.ability.name).join(", ")}
      </Text>
      <Text>Estatísticas:</Text>
      {pokemon.stats.map((s) => (
        <Text key={s.stat.name}>
          {" "}
          - {s.stat.name}: {s.base_stat}
        </Text>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  image: { width: 200, height: 200, alignSelf: "center" },
  name: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 10,
  },
  error: { textAlign: "center", marginTop: 20, color: "red" },
});

export default PokemonDetailsView;
