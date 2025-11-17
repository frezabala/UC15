// import { Button, Image, StyleSheet, Text, View } from "react-native";
// import React from "react";
// import { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
// import { RootTabParamList } from "../interfaces/NavegationInterfaces";


// type ProfileScreenProp = BottomTabScreenProps<RootTabParamList, "Profile">;

// export default function ProfileScreen({  navigation,  route,}: ProfileScreenProp) {
//   const { userId } = route.params;

//   return (
//     <View style={styles.container}>
//       <Text style={styles.text}>ProfileScreen do Usuario de ID: {userId}</Text>
//       <Text> Meu Precioso</Text>
//       <Image
//         style={styles.img}
//         source={{
//           uri: "https://uploads.jovemnerd.com.br/wp-content/uploads/2018/07/senhor-dos-aneis-serie.jpg",
//         }}
//       ></Image>

//       <Button title="Voltar para Home" onPress={() => navigation.goBack()} />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   text: {
//     color: "red",
//     fontSize: 18,
//     fontWeight: "bold",
//   },
//   img: {
//     width: 200,
//     height: 200,
//     borderRadius: 10,
//     borderColor: "#2b2525ff",
//     borderWidth: 1,
//     elevation: 50,
//   },
// });
