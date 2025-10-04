import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, Image, ActivityIndicator, StyleSheet } from "react-native";
import axios from "axios";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

const Stack = createNativeStackNavigator();

// Tela 1 – Lista de Pokémons
function HomeScreen({ navigation }) {
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("https://pokeapi.co/api/v2/pokemon?limit=20")
      .then(response => setPokemons(response.data.results))
      .catch(error => console.log(error))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <ActivityIndicator size="large" color="#FF0000" style={{ flex: 1, justifyContent: "center" }} />;
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={pokemons}
        keyExtractor={(item) => item.name}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate("Detalhes", { url: item.url })}
          >
            <Text style={styles.name}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

// Tela 2 – Detalhes do Pokémon
function DetailsScreen({ route }) {
  const { url } = route.params;
  const [pokemon, setPokemon] = useState(null);

  useEffect(() => {
    axios.get(url)
      .then(response => setPokemon(response.data))
      .catch(error => console.log(error));
  }, []);

  if (!pokemon) {
    return <ActivityIndicator size="large" color="#FF0000" style={{ flex: 1, justifyContent: "center" }} />;
  }

  return (
    <View style={styles.detailsContainer}>
      <Text style={styles.title}>{pokemon.name.toUpperCase()}</Text>
      <Image
        source={{ uri: pokemon.sprites.front_default }}
        style={{ width: 150, height: 150 }}
      />
      <Text>Altura: {pokemon.height}</Text>
      <Text>Peso: {pokemon.weight}</Text>
      <Text>Tipo: {pokemon.types.map(t => t.type.name).join(", ")}</Text>
    </View>
  );
}

// Navegação principal
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Pokédex" component={HomeScreen} />
        <Stack.Screen name="Detalhes" component={DetailsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#FFF" },
  card: { padding: 20, marginBottom: 10, backgroundColor: "#f0f0f0", borderRadius: 10 },
  name: { fontSize: 18, fontWeight: "bold" },
  detailsContainer: { flex: 1, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 20 },
});
