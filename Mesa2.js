import React, { useState } from "react";
import { View, TextInput, Button, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Mesa2Screen({ navigation }) {
  const [novoNome, setNovoNome] = useState("");

  const salvarNome = async () => {
    try {
      // Salva o nome associado à chave '@nome_mesa_2'
      await AsyncStorage.setItem("@nome_mesa_2", novoNome);
      
      // Volta para a tela anterior após salvar
      navigation.goBack();
    } catch (e) {
      console.error("Erro ao salvar o nome:", e);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Digite o novo nome da mesa"
        value={novoNome}
        onChangeText={setNovoNome}
      />
      <Button title="Salvar Nome" onPress={salvarNome} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  input: { borderWidth: 1, borderColor: "#ccc", padding: 10, marginBottom: 20, borderRadius: 5 }
});