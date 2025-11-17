import {  Button,  Image,  StyleSheet, Text,  TouchableOpacity,  View,} from "react-native";
import React from "react";
import {  HomeScreenPropsTop } from "../interfaces/type";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen({ navigation }: HomeScreenPropsTop) {
  return (
    <SafeAreaView>
      <View style={styles.container}>
        <Text style={styles.text}>Home Screen </Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("About")}
        >
          <Text style={styles.txts}>Ir para About</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    color: "#080c49e3",
    fontSize: 25,
    fontWeight: "bold",
    marginBottom: 20,
  },
  txt: {
    color: "#ffffffff",
    fontWeight: "bold",
  },
  txts: {
    color: "#ffffffff",
    fontWeight: "bold",
  },
  img: {
    width: 200,
    height: 200,
    borderRadius: 10,
    borderColor: "#2b2525ff",
    borderWidth: 1,
    elevation: 50,
  },
  button: {
    marginTop: 20,
    backgroundColor: "#1b56d4ff",
    padding: 10,
    borderRadius: 5,
  },
});
// <View style={styles.container}>
//   <Text style={styles.text}>Smigol</Text>
//   <Image
//     style={styles.img}
//     source={{
//       uri: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExanlnNHZyYTB2Z2k1MWg5a3gxc3dtbnoxbGJsZjZ6eWFlaW94dWp4ciZlcD12MV9naWZzX3NlYXJjaCZjdD1n/I5Lt7pWG1Y3sY/giphy.gif",
//     }}
//   ></Image>
//        <TouchableOpacity
//          style={styles.button}
//         onPress={() => navigation.navigate("About")}
//        >
//          <Text style={styles.txts}>Ir para About</Text>
//        </TouchableOpacity>
// </View>
