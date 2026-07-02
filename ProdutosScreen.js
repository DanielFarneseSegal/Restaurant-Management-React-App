import React, { useState, useCallback } from "react";
import { View, Text, TouchableOpacity, StyleSheet, FlatList } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Cardápio fixo do seu estabelecimento (você pode mudar os nomes e preços aqui!)
const CARDAPIO_DISPONIVEL = [
  { id: "1", nome: "Refrigerante Lata", preco: 6.00 },
  { id: "2", nome: "Hambúrguer Artesanal", preco: 28.90 },
  { id: "3", nome: "Porção de Batata Frita", preco: 18.00 },
  { id: "4", nome: "Suco Natural", preco: 8.50 },
  { id: "5", nome: "Cerveja Long Neck", preco: 9.00 },
  { id: "6", nome: "Sobremesa da Casa", preco: 14.00 },
];

export default function ProdutosScreen({ route, navigation }) {
  // Pegamos a chave da mesa que veio lá da ListaScreen (ex: @nome_mesa_1)
  const { chaveMesa } = route.params || { chaveMesa: "" };
  
  // Transformamos a chave para o formato de produtos (ex: @produtos_mesa_1)
  const chaveProdutos = chaveMesa.replace("@nome_", "@produtos_");

  // Estado para controlar as quantidades selecionadas de cada produto
  // Será um objeto no formato: { "id_do_produto": quantidade } -> ex: { "1": 2, "3": 1 }
  const [quantidades, setQuantidades] = useState({});

  useFocusEffect(
    useCallback(() => {
      const carregarQuantidadesAtuais = async () => {
        try {
          const dadosSalvos = await AsyncStorage.getItem(chaveProdutos);
          if (dadosSalvos !== null) {
            const itensSalvos = JSON.parse(dadosSalvos);
            
            // Monta o estado inicial com o que já estava consumido na mesa
            const mapaQuantidades = {};
            itensSalvos.forEach(item => {
              mapaQuantidades[item.id] = item.quantidade;
            });
            setQuantidades(mapaQuantidades);
          }
        } catch (e) {
          console.error("Erro ao carregar quantidades:", e);
        }
      };

      carregarQuantidadesAtuais();
    }, [chaveProdutos])
  );

  // Função para aumentar a quantidade (+1)
  const adicionarItem = (id) => {
    setQuantidades(prev => ({
      ...prev,
      [id]: (prev[id] || 0) + 1
    }));
  };

  // Função para diminuir a quantidade (-1)
  const removerItem = (id) => {
    setQuantidades(prev => {
      const qtdAtual = prev[id] || 0;
      if (qtdAtual <= 0) return prev; // Não deixa ficar negativo
      return {
        ...prev,
        [id]: qtdAtual - 1
      };
    });
  };

  // Função que junta as quantidades com os dados do cardápio e salva no AsyncStorage
  const salvarPedido = async () => {
    try {
      // Mapeia o cardápio e gera a lista final apenas com os itens que têm quantidade > 0
      const listaParaSalvar = CARDAPIO_DISPONIVEL.map(produto => ({
        id: produto.id,
        nome: produto.nome,
        preco: produto.preco,
        quantidade: quantidades[produto.id] || 0
      })).filter(item => item.quantidade > 0); // Regra de ouro: se for 0, some!

      // Salva no banco local do dispositivo
      await AsyncStorage.setItem(chaveProdutos, JSON.stringify(listaParaSalvar));
      
      // Volta para a tela da lista de consumo atualizada
      navigation.goBack();
    } catch (e) {
      console.error("Erro ao salvar o pedido:", e);
    }
  };

  // Renderiza cada item do cardápio com os botões de controle
  const renderItem = ({ item }) => {
    const qtd = quantidades[item.id] || 0;

    return (
      <View style={styles.cardProduto}>
        <View style={styles.infoProduto}>
          <Text style={styles.nomeProduto}>{item.nome}</Text>
          <Text style={styles.precoProduto}>R$ {item.preco.toFixed(2)}</Text>
        </View>

        <View style={styles.controles}>
          {/* Botão de Menos */}
          <TouchableOpacity style={styles.botaoControle} onPress={() => removerItem(item.id)}>
            <Text style={styles.txtControle}>-</Text>
          </TouchableOpacity>

          {/* Quantidade Atual */}
          <Text style={styles.txtQuantidade}>{qtd}</Text>

          {/* Botão de Mais */}
          <TouchableOpacity style={styles.botaoControle} onPress={() => adicionarItem(item.id)}>
            <Text style={styles.txtControle}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Adicionar Itens</Text>

      <FlatList
        data={CARDAPIO_DISPONIVEL}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listaContainer}
      />

      {/* Botão de Ação no Rodapé */}
      <View style={styles.rodape}>
        <TouchableOpacity style={styles.botaoSalvar} onPress={salvarPedido}>
          <Text style={styles.txtBotaoSalvar}>Confirmar e Salvar</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.botaoCancelar} onPress={() => navigation.goBack()}>
          <Text style={styles.txtBotaoCancelar}>Cancelar</Text>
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
  titulo: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#2c3e50",
    textAlign: "center",
    marginVertical: 20,
  },
  listaContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  cardProduto: {
    backgroundColor: "#ffffff",
    padding: 15,
    borderRadius: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
    elevation: 1,
  },
  infoProduto: {
    flex: 1,
  },
  nomeProduto: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#2c3e50",
  },
  precoProduto: {
    fontSize: 14,
    color: "#2ecc71",
    fontWeight: "bold",
    marginTop: 4,
  },
  controles: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
  },
  botaoControle: {
    backgroundColor: "#f1f2f6",
    width: 35,
    height: 35,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ced6e0",
  },
  txtControle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2c3e50",
  },
  txtQuantidade: {
    fontSize: 16,
    fontWeight: "bold",
    minWidth: 20,
    textAlign: "center",
  },
  rodape: {
    backgroundColor: "#ffffff",
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: "#dcdde1",
    gap: 10,
  },
  botaoSalvar: {
    backgroundColor: "#2ecc71",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  txtBotaoSalvar: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "bold",
  },
  botaoCancelar: {
    alignItems: "center",
    padding: 10,
  },
  txtBotaoCancelar: {
    color: "#a4b0be",
    fontSize: 15,
  },
});