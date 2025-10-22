import React, { useState } from "react";
import { View, Text, Button, StyleSheet } from "react-native";

export default function Esconder() {
  // Declarando o estado 'contador' com valor inicial 0
  const [visivel, setVisivel] = useState(false);




  return (
    <View style={styles.container}>
        <Button 
        title= {visivel ? 'Esconder Texto' : 'Mostrar Texto'}
        onPress={() => setVisivel(!visivel)} />

        {visivel ? <Text style={styles.text} >Texto Apareceu</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
    text:{
    color: 'white',
    fontSize: 20,
    marginBottom: 10,
  }
});
