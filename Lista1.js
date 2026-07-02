import React, { useState, useCallback } from "react";
import { View, Text, TouchableOpacity, StyleSheet, FlatList } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function ListaScreen({ route, navigation }) {
  const { nomeMesa, chaveMesa } = route.params || { nomeMesa: "Mesa Ocupada", chaveMesa: "" };
  const [produtosConsumidos, setProdutosConsumidos] = useState([]);

  const chaveProdutos = chaveMesa.replace("@nome_", "@produtos_");

  useFocusEffect(
    useCallback(() => {
      const carregarProdutosDaMesa = async () => {
        try {
          const dadosSalvos = await AsyncStorage.getItem(chaveProdutos);

          if (dadosSalvos !== null) {
            const itensObtidos = JSON.parse(dadosSalvos);
            const itensValidos = itensObtidos.filter(item => item.quantidade > 0);
            setProdutosConsumidos(itensValidos);
          } else {
            setProdutosConsumidos([]);
          }
        } catch (e) {
          console.error("Erro ao carregar os produtos:", e);
        }
      };

      carregarProdutosDaMesa();
    }, [chaveProdutos])
  );

  const calcularSubtotal = () => {
    return produtosConsumidos.reduce((total, item) => total + (item.preco * item.quantidade), 0);
  };


  const excluirMesa = async () => {
    try {
      await AsyncStorage.setItem(chaveMesa, "");
      await AsyncStorage.removeItem(chaveProdutos); // Remove os produtos da mesa
      navigation.goBack(); // Retorna para a HomeScreen de imediato
    } catch (e) {
      console.error("Erro ao excluir dados da mesa:", e);
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.cardProduto}>
      <View>
        <Text style={styles.nomeProduto}>{item.nome}</Text>
        <Text style={styles.detalheProduto}>
          {item.quantidade}x u. · R$ {item.preco.toFixed(2)} cada
        </Text>
      </View>
      <Text style={styles.precoTotalItem}>
        R$ {(item.preco * item.quantidade).toFixed(2)}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.cabecalho}>
        <Text style={styles.tituloMesa}>Consumo Atual</Text>
        <Text style={styles.nomeCliente}>Cliente: {nomeMesa}</Text>
      </View>

      <FlatList
        data={produtosConsumidos}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listaContainer}
        ListEmptyComponent={
          <Text style={styles.listaVazia}>Nenhum produto consumido ainda.</Text>
        }
      />

      <View style={styles.rodape}>
        <View style={styles.linhaSubtotal}>
          <Text style={styles.txtSubtotalLabel}>Subtotal:</Text>
          <Text style={styles.txtSubtotalValor}>R$ {calcularSubtotal().toFixed(2)}</Text>
        </View>

        <TouchableOpacity 
          style={styles.botaoAdicionar}
          onPress={() => navigation.navigate("Produtos", { chaveMesa })}
        >
          <Text style={styles.txtBotao}>+ Adicionar Itens</Text>
        </TouchableOpacity>

        <View style={styles.linhaAcoes}>
          
          {/* À Esquerda: Excluir (Limpa e volta) */}
          <TouchableOpacity style={[styles.botaoAcao, styles.btnExcluir]} onPress={excluirMesa}>
            <Text style={styles.txtBotao}>Excluir</Text>
          </TouchableOpacity>

          {/* No Centro: Voltar */}
          <TouchableOpacity style={[styles.botaoAcao, styles.btnVoltar]} onPress={() => navigation.goBack()}>
            <Text style={styles.txtBotaoVoltar}>Voltar</Text>
          </TouchableOpacity>

          {/* À Direita: Pagar (Identifica apenas a mesa e troca de tela) */}
          <TouchableOpacity 
            style={[styles.botaoAcao, styles.btnPagar]} 
            onPress={() => navigation.navigate("Pagamento", { nomeMesa, chaveMesa })}
          >
            <Text style={styles.txtBotao}>Pagar</Text>
          </TouchableOpacity>

        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f6fa" },
  cabecalho: { backgroundColor: "#ffffff", padding: 20, borderBottomWidth: 1, borderBottomColor: "#dcdde1", elevation: 2 },
  tituloMesa: { fontSize: 14, color: "#7f8c8d", textTransform: "uppercase", fontWeight: "bold" },
  nomeCliente: { fontSize: 24, fontWeight: "bold", color: "#2c3e50", marginTop: 4 },
  listaContainer: { padding: 20 },
  cardProduto: { backgroundColor: "#ffffff", padding: 15, borderRadius: 10, flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 10, elevation: 1 },
  nomeProduto: { fontSize: 16, fontWeight: "bold", color: "#2c3e50" },
  detalheProduto: { fontSize: 14, color: "#95a5a6", marginTop: 2 },
  precoTotalItem: { fontSize: 16, fontWeight: "bold", color: "#2c3e50" },
  listaVazia: { textAlign: "center", color: "#95a5a6", marginTop: 40, fontSize: 16 },
  rodape: { backgroundColor: "#ffffff", padding: 20, borderTopWidth: 1, borderTopColor: "#dcdde1" },
  linhaSubtotal: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 15 },
  txtSubtotalLabel: { fontSize: 18, color: "#7f8c8d", fontWeight: "bold" },
  txtSubtotalValor: { fontSize: 24, color: "#e74c3c", fontWeight: "bold" },
  botaoAdicionar: { backgroundColor: "#2ecc71", padding: 15, borderRadius: 8, alignItems: "center", marginBottom: 15 },
  linhaAcoes: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 10 },
  botaoAcao: { flex: 1, padding: 12, borderRadius: 8, alignItems: "center", justifyContent: "center" },
  btnExcluir: { backgroundColor: "#e74c3c" },
  btnVoltar: { backgroundColor: "transparent", borderWidth: 1, borderColor: "#7f8c8d" },
  btnPagar: { backgroundColor: "#3498db" },
  txtBotao: { color: "#ffffff", fontSize: 14, fontWeight: "bold" },
  txtBotaoVoltar: { color: "#7f8c8d", fontSize: 14, fontWeight: "bold" },
});