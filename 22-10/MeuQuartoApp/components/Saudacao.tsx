import React, { useState } from "react";
import { TextInput, View, Text, StyleSheet } from "react-native";

export default function Saudacao() {
  const [nome, setNome] = useState<string>("");
  return (
    <View style={styles.container}>
  
      <TextInput style={styles.input}
        placeholder="Digite seu nome"
        value={nome}
        onChangeText={setNome}
      ></TextInput>
        <Text style={styles.text}>Olá, {nome}</Text>
    </View>
  );
}


const styles = StyleSheet.create({
    container: {
    flex: 1,
    backgroundColor: "#292929ff",
    justifyContent: 'center',
    alignItems: 'center',
  },
  text:{
    color: '#ffffffff',
    fontSize: 20,
    marginBottom: 10,
  },
  input:{
   width: "80%",
   height: 50,
   fontSize: 14,
   backgroundColor: '#ffffff',
   borderRadius: 10,
  }
  });
