import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import {  AboutScreenPropsTop } from "../interfaces/type";

export default function AboutScreen({ navigation }: AboutScreenPropsTop) {
  return (
    <View style={styles.container}>
      <Text style={styles.txt}> Meu Precioso</Text>
      <Image
        source={{ uri: "https://uploads.jovemnerd.com.br/wp-content/uploads/2018/07/senhor-dos-aneis-serie.jpg" }}
        style={styles.img}
      />
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.txts}>Voltar para Home</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  img: {
    width: 200,
    height: 200,
    borderRadius: 10,
    borderColor: "#2b2525ff",
    borderWidth: 1,
    elevation: 50,
  },
  txt: {
    color: "#080c49e3",
    fontSize: 20,
    marginBottom: 20,
    fontWeight: "bold",
  },
  txts: {
    color: "#ffffffff",
    fontWeight: "bold",
  },
  button: {
    marginTop: 20,
    backgroundColor: "#1b56d4ff",
    padding: 10,
    borderRadius: 5,
  },
});
