import React, { useState, useCallback } from "react";
import { View, Text, TouchableOpacity, StyleSheet, FlatList, ScrollView } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function PagamentoScreen({ route, navigation }) {
  const { nomeMesa, chaveMesa } = route.params || { nomeMesa: "Mesa Ocupada", chaveMesa: "" };
  const [produtosConsumidos, setProdutosConsumidos] = useState([]);

  const chaveProdutos = chaveMesa.replace("@nome_", "@produtos_");

  useFocusEffect(
    useCallback(() => {
      const carregarProdutosParaPagamento = async () => {
        try {
          const dadosSalvos = await AsyncStorage.getItem(chaveProdutos);
          if (dadosSalvos !== null) {
            const itensObtidos = JSON.parse(dadosSalvos);
            const itensValidos = itensObtidos.filter(item => item.quantidade > 0);
            setProdutosConsumidos(itensValidos);
          }
        } catch (e) {
          console.error("Erro ao carregar os produtos para pagamento:", e);
        }
      };

      carregarProdutosParaPagamento();
    }, [chaveProdutos])
  );

  const subtotal = produtosConsumidos.reduce((total, item) => total + (item.preco * item.quantidade), 0);
  const taxaGarcom = subtotal * 0.10;
  const totalGeral = subtotal + taxaGarcom;

  const finalizarPagamento = async () => {
    try {
      await AsyncStorage.setItem(chaveMesa, "");
      await AsyncStorage.removeItem(chaveProdutos);

      navigation.navigate("Home"); 
    } catch (e) {
      console.error("Erro ao finalizar o pagamento:", e);
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.linhaResumo}>
      <Text style={styles.txtProdutoInfo}>
        {item.quantidade}x {item.nome}
      </Text>
      <Text style={styles.txtProdutoPreco}>
        R$ {(item.preco * item.quantidade).toFixed(2)}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        
        {/* Cabeçalho informativo */}
        <View style={styles.cartao}>
          <Text style={styles.tituloMesa}>Fechamento de Conta</Text>
          <Text style={styles.nomeCliente}>Cliente: {nomeMesa}</Text>
        </View>

        {/* Resumo dos Itens Consumidos */}
        <Text style={styles.secaoTitulo}>Resumo do Consumo</Text>
        <View style={styles.cartaoItens}>
          <FlatList
            data={produtosConsumidos}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            scrollEnabled={false} // Desativado para não conflitar com o ScrollView principal
            ListEmptyComponent={
              <Text style={styles.txtVazio}>Nenhum item para listar.</Text>
            }
          />
        </View>

        {/* Detalhamento dos Valores */}
        <Text style={styles.secaoTitulo}>Valores</Text>
        <View style={styles.cartaoValores}>
          <View style={styles.linhaValor}>
            <Text style={styles.txtLabel}>Subtotal dos itens:</Text>
            <Text style={styles.txtValor}>R$ {subtotal.toFixed(2)}</Text>
          </View>
          
          <View style={styles.linhaValor}>
            <Text style={styles.txtLabel}>Taxa de Serviço (10%):</Text>
            <Text style={styles.txtValor}>R$ {taxaGarcom.toFixed(2)}</Text>
          </View>

          <View style={[styles.linhaValor, styles.bordaTotal]}>
            <Text style={styles.txtLabelTotal}>Total Geral:</Text>
            <Text style={styles.txtValorTotal}>R$ {totalGeral.toFixed(2)}</Text>
          </View>
        </View>

      </ScrollView>

      {/* Botões de Ação Fixos no Rodapé */}
      <View style={styles.rodape}>
        <TouchableOpacity style={styles.botaoConfirmar} onPress={finalizarPagamento}>
          <Text style={styles.txtBotaoConfirmar}>Confirmar e Finalizar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botaoVoltar} onPress={() => navigation.goBack()}>
          <Text style={styles.txtBotaoVoltar}>Voltar à Lista</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f6fa",
  },
  scrollContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  cartao: {
    backgroundColor: "#ffffff",
    padding: 20,
    borderRadius: 12,
    elevation: 2,
    marginBottom: 20,
  },
  tituloMesa: {
    fontSize: 14,
    color: "#7f8c8d",
    textTransform: "uppercase",
    fontWeight: "bold",
  },
  nomeCliente: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#2c3e50",
    marginTop: 4,
  },
  secaoTitulo: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#7f8c8d",
    marginBottom: 10,
    marginLeft: 5,
  },
  cartaoItens: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 15,
    elevation: 1,
    marginBottom: 20,
  },
  linhaResumo: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#f1f2f6",
  },
  txtProdutoInfo: {
    fontSize: 15,
    color: "#2c3e50",
  },
  txtProdutoPreco: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#2c3e50",
  },
  txtVazio: {
    textAlign: "center",
    color: "#95a5a6",
    paddingVertical: 10,
  },
  cartaoValores: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 20,
    elevation: 2,
  },
  linhaValor: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  txtLabel: {
    fontSize: 15,
    color: "#7f8c8d",
  },
  txtValor: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#2c3e50",
  },
  bordaTotal: {
    borderTopWidth: 1,
    borderTopColor: "#ced6e0",
    paddingTop: 15,
    marginTop: 5,
    marginBottom: 0,
  },
  txtLabelTotal: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2c3e50",
  },
  txtValorTotal: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#2ecc71", // Verde destacando o valor final
  },
  rodape: {
    backgroundColor: "#ffffff",
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: "#dcdde1",
    gap: 10,
  },
  botaoConfirmar: {
    backgroundColor: "#2ecc71",
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
  },
  txtBotaoConfirmar: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "bold",
  },
  botaoVoltar: {
    alignItems: "center",
    padding: 10,
  },
  txtBotaoVoltar: {
    color: "#7f8c8d",
    fontSize: 15,
  },
});