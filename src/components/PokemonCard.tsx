import React from "react";
import { Text, Image, TouchableOpacity, StyleSheet } from "react-native";

interface PokemonCardProps {
  name: string;
  image: string;
  onPress: () => void;
}

const PokemonCard: React.FC<PokemonCardProps> = ({ name, image, onPress }) => {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      accessibilityLabel={`Ver detalhes de ${name}`}
      accessibilityHint="Navega para a tela de detalhes do Pokémon"
    >
      <Image
        source={{ uri: image }}
        style={styles.image}
        accessibilityLabel={`Imagem de ${name}`}
      />
      <Text style={styles.name}>
        {name.charAt(0).toUpperCase() + name.slice(1)}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#f0f0f0",
    borderRadius: 10,
    padding: 10,
    margin: 10,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  image: {
    width: 100,
    height: 100,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 10,
  },
});

export default PokemonCard;
