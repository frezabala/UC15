import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { useTema } from "../context/TemaContext";
import Botao from "./Botao";
import Switchbtn from "./Switchbtn";

export default function Tela() {
  const { temaEscuro } = useTema();

  return (
    <View style={[styles.container, { backgroundColor: temaEscuro ? "#000000ff" : "#fff" },]}>
      <Text style={[styles.texto, { color: temaEscuro ? "#fff" : "#000" }]}>
        Tema atual: {temaEscuro ? "Escuro" : "Claro"}
      </Text>
    <Switchbtn />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: 20,
  },
  texto: {
    fontSize: 20,
  },
});
