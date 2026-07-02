import React, { useState, useCallback } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function HomeScreen({ navigation }) {
  const [nomeMesa1, setNomeMesa1] = useState("Mesa 1");
  const [nomeMesa2, setNomeMesa2] = useState("Mesa 2");
  const [nomeMesa3, setNomeMesa3] = useState("Mesa 3");
  const [nomeMesa4, setNomeMesa4] = useState("Mesa 4");
  const [nomeMesa5, setNomeMesa5] = useState("Mesa 5");
  const [nomeMesa6, setNomeMesa6] = useState("Mesa 6");

  useFocusEffect(
    useCallback(() => {
      const carregarNomes = async () => {
        try {
          const nomeSalvo1 = await AsyncStorage.getItem("@nome_mesa_1");
          const nomeSalvo2 = await AsyncStorage.getItem("@nome_mesa_2");
          const nomeSalvo3 = await AsyncStorage.getItem("@nome_mesa_3");
          const nomeSalvo4 = await AsyncStorage.getItem("@nome_mesa_4");
          const nomeSalvo5 = await AsyncStorage.getItem("@nome_mesa_5");
          const nomeSalvo6 = await AsyncStorage.getItem("@nome_mesa_6");

          setNomeMesa1(nomeSalvo1 && nomeSalvo1.trim() !== "" ? nomeSalvo1 : "Mesa 1");
          setNomeMesa2(nomeSalvo2 && nomeSalvo2.trim() !== "" ? nomeSalvo2 : "Mesa 2");
          setNomeMesa3(nomeSalvo3 && nomeSalvo3.trim() !== "" ? nomeSalvo3 : "Mesa 3");
          setNomeMesa4(nomeSalvo4 && nomeSalvo4.trim() !== "" ? nomeSalvo4 : "Mesa 4");
          setNomeMesa5(nomeSalvo5 && nomeSalvo5.trim() !== "" ? nomeSalvo5 : "Mesa 5");
          setNomeMesa6(nomeSalvo6 && nomeSalvo6.trim() !== "" ? nomeSalvo6 : "Mesa 6");

        } catch (e) {
          console.error("Erro ao carregar os nomes:", e);
        }
      };

      carregarNomes();
    }, [])
  );

  // Função para descobrir se a mesa está aberta (true) ou fechada (false)
  const estaAberta = (nomeAtual, nomePadrao) => {
    return nomeAtual === nomePadrao;
  };

  // Função inteligente que decide para qual tela o usuário vai
  const irParaMesa = (nomeAtual, nomePadrao, telaCadastroMesa, listamesa) => {
    if (estaAberta(nomeAtual, nomePadrao)) {
      navigation.navigate(telaCadastroMesa);
    } else {
      navigation.navigate(listamesa, { 
        nomeMesa: nomeAtual, 
        chaveMesa: `@nome_${nomePadrao.toLowerCase().replace(" ", "_")}` 
      });
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Mesas</Text>

      <View style={styles.grid}>
        
        {/* Mesa 1 */}
        <TouchableOpacity
          style={[styles.quadradoMesa, { backgroundColor: estaAberta(nomeMesa1, "Mesa 1") ? "#2ecc71" : "#e74c3c" }]}
          onPress={() => irParaMesa(nomeMesa1, "Mesa 1", "Mesa1", "Lista1")}
        >
          <Text style={styles.textoMesa}>{nomeMesa1}</Text>
        </TouchableOpacity>

        {/* Mesa 2 */}
        <TouchableOpacity
          style={[styles.quadradoMesa, { backgroundColor: estaAberta(nomeMesa2, "Mesa 2") ? "#2ecc71" : "#e74c3c" }]}
          onPress={() => irParaMesa(nomeMesa2, "Mesa 2", "Mesa2", "Lista1")}
        >
          <Text style={styles.textoMesa}>{nomeMesa2}</Text>
        </TouchableOpacity>

        {/* Mesa 3 */}
        <TouchableOpacity
          style={[styles.quadradoMesa, { backgroundColor: estaAberta(nomeMesa3, "Mesa 3") ? "#2ecc71" : "#e74c3c" }]}
          onPress={() => irParaMesa(nomeMesa3, "Mesa 3", "Mesa3", "Lista1")}
        >
          <Text style={styles.textoMesa}>{nomeMesa3}</Text>
        </TouchableOpacity>

        {/* Mesa 4 */}
        <TouchableOpacity
          style={[styles.quadradoMesa, { backgroundColor: estaAberta(nomeMesa4, "Mesa 4") ? "#2ecc71" : "#e74c3c" }]}
          onPress={() => irParaMesa(nomeMesa4, "Mesa 4", "Mesa4", "Lista1")}
        >
          <Text style={styles.textoMesa}>{nomeMesa4}</Text>
        </TouchableOpacity>

        {/* Mesa 5 */}
        <TouchableOpacity
          style={[styles.quadradoMesa, { backgroundColor: estaAberta(nomeMesa5, "Mesa 5") ? "#2ecc71" : "#e74c3c" }]}
          onPress={() => irParaMesa(nomeMesa5, "Mesa 5", "Mesa5", "Lista1")}
        >
          <Text style={styles.textoMesa}>{nomeMesa5}</Text>
        </TouchableOpacity>

        {/* Mesa 6 */}
        <TouchableOpacity
          style={[styles.quadradoMesa, { backgroundColor: estaAberta(nomeMesa6, "Mesa 6") ? "#2ecc71" : "#e74c3c" }]}
          onPress={() => irParaMesa(nomeMesa6, "Mesa 6", "Mesa6", "Lista1")}
        >
          <Text style={styles.textoMesa}>{nomeMesa6}</Text>
        </TouchableOpacity>

      </View>

      <TouchableOpacity
        style={styles.botaoPerfil}
        onPress={() => navigation.navigate("Perfil")}
      >
        <Text style={styles.textoPerfil}>Meu Perfil</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    justifyContent: "center",
  },
  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 15,
  },
  quadradoMesa: {
    width: "15%",
    aspectRatio: 1,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 12,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  textoMesa: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
    padding: 5,
  },
  botaoPerfil: {
    backgroundColor: "#34495e",
    padding: 15,
    borderRadius: 8,
    marginTop: 30,
    alignItems: "center",
  },
  textoPerfil: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});