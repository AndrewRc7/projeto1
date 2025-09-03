import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, Button, TextInput } from 'react-native';

export default function App() {
  const [nome, setNome] = useState("");

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Qual é o seu Time?</Text>
      <TextInput
        style={{ borderWidth: 1, padding: 8, width: 220, marginTop: 10, backgroundColor:'#800606ff'}}
        placeholder="Escreva aqui"
        onChangeText={setNome}
      />
      <Text style={{ marginTop: 15 }}> {nome || "SAUDACÕES RUBRO NEGRAS"}!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 5,
    backgroundColor: '#081585ff',
    alignItems: 'left',
    justifyContent: 'left',
  },
});
