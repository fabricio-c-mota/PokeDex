import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import PokemonListView from "../views/PokemonListView";
import PokemonDetailsView from "../views/PokemonDetailsView";

export type RootStackParamList = {
  List: undefined;
  Details: { url: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="List">
        <Stack.Screen
          name="List"
          component={PokemonListView}
          options={{ title: "Pokédex" }}
        />
        <Stack.Screen
          name="Details"
          component={PokemonDetailsView}
          options={{ title: "Detalhes" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
