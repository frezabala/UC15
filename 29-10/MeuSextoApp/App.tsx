import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { TemaProvaider } from "./context/TemaContext";
import Tela from "./components/Tela";
import { UsuarioProvider } from "./context/UserContext";
import { TelaUser } from "./components/TelaUser";

export default function App() {
  return (
    
      <UsuarioProvider>
        <TelaUser />
      </UsuarioProvider>
  
  );
}


