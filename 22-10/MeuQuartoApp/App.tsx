
import { StyleSheet, Text, View } from 'react-native';

import Saudacao from './components/Saudacao';
import Esconder from './components/Esconder';
import ModoEscuroClaro from './components/ModoEscuroClaro';
import Tarefas from './components/Tarefas';
export default function App() {
  return (
    <View style={styles.container}> 
      <Tarefas />




</View>
  );
}

const styles = StyleSheet.create({
 container:{
    flex: 1,
    justifyContent: 'center',

  }
});
