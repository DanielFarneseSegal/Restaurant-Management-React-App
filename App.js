import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "./LoginScreen";
import HomeScreen from "./HomeScreen";
import ListaScreen from "./ListaScreen";
import DetalhesScreen from "./DetalhesScreen";
import PerfilScreen from "./PerfilScreen";
import ProdutosScreen from "./ProdutosScreen";
import Mesa1Screen from "./Mesa1";
import Mesa2Screen from "./Mesa2";
import Mesa3Screen from "./Mesa3";
import Mesa4Screen from "./Mesa4";
import Mesa5Screen from "./Mesa5";
import Mesa6Screen from "./Mesa6";
import Lista1 from "./Lista1";
import PagamentoScreen from "./pagamento";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen 
          name="Login" 
          component={LoginScreen}
          options={{ title: "Entrar" }}
        />

        <Stack.Screen 
          name="Home" 
          component={HomeScreen}
          options={{ title: "Início" }}
        />
        <Stack.Screen 
          name="Pagamento"
          component={PagamentoScreen}
          options={{title: "Pagamento"}}
        />
        <Stack.Screen 
          name="Produtos" 
          component={ProdutosScreen}
          options={{ title: "Produtos" }}
        />
        <Stack.Screen 
          name="Mesa1" 
          component={Mesa1Screen}
          options={{ title: "Mesa 1" }}
        />
        <Stack.Screen 
          name="Mesa2" 
          component={Mesa2Screen}
          options={{ title: "Mesa 2" }}
        />
        <Stack.Screen 
          name="Mesa3" 
          component={Mesa3Screen}
          options={{ title: "Mesa 3" }}
        />
        <Stack.Screen 
          name="Mesa4" 
          component={Mesa4Screen}
          options={{ title: "Mesa 4" }}
        />
        <Stack.Screen 
          name="Mesa5" 
          component={Mesa5Screen}
          options={{ title: "Mesa 5" }}
        />
        <Stack.Screen 
          name="Mesa6" 
          component={Mesa6Screen}
          options={{ title: "Mesa 6" }}
        />

        <Stack.Screen 
          name="Lista1" 
          component={Lista1}
          options={{ title: "Lista 1" }}
        />

        <Stack.Screen 
          name="Detalhes" 
          component={DetalhesScreen}
          options={{ title: "Detalhes" }}
        />

        <Stack.Screen 
          name="Perfil" 
          component={PerfilScreen}
          options={{ title: "Perfil" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}