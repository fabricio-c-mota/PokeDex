import React from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { usePokemonListViewModel } from "../viewmodels/PokemonListViewModel";
import PokemonCard from "../components/PokemonCard";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";

const PokemonListView: React.FC = () => {
  const { pokemons, loading, error, nextUrl, loadPokemons } =
    usePokemonListViewModel();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const renderItem = ({
    item,
  }: {
    item: { name: string; image: string; url: string };
  }) => (
    <PokemonCard
      name={item.name}
      image={item.image}
      onPress={() => navigation.navigate("Details", { url: item.url })}
    />
  );

  if (error) return <Text style={styles.error}>Erro: {error}</Text>;

  if (loading && pokemons.length === 0) {
    return (
      <ActivityIndicator size="large" color="#0000ff" style={styles.center} />
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={pokemons}
        renderItem={renderItem}
        keyExtractor={(item) => item.name}
        onEndReached={() => nextUrl && loadPokemons(nextUrl)}
        onEndReachedThreshold={0.5}
        ListFooterComponent={
          loading ? <ActivityIndicator size="large" color="#0000ff" /> : null
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  error: { textAlign: "center", marginTop: 20, color: "red" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
});

export default PokemonListView;
