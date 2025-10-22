import React, { useState } from "react";
import { View, Text, Button, StyleSheet } from "react-native";

export default function Contador() {
  // Declarando o estado 'contador' com valor inicial 0
  const [contador, setContador] = useState<number>(0);

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Contador: {contador}</Text>

      <Button title="Clique" onPress={() => setContador(contador + 1)} />
    </View>
  );
}

const styles = StyleSheet.create({
    container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    
  },
  text:{
    color: 'white',
    fontSize: 20,
    marginBottom: 10,
  }
  });

