import { StyleSheet, Switch, Text, View } from 'react-native'
import React from 'react'
import { useTema } from '../context/TemaContext';

export default function Switchbtn() {
  const {temaEscuro, setTemaEscuro} = useTema();
  return (
    <View>
      <Switch
      value={temaEscuro}
      onValueChange={() => setTemaEscuro(!temaEscuro)}  
      trackColor={{false: "#0077ffff", true: "#6a55c7ff"}}
      thumbColor={temaEscuro ? '#4825c7ff' : '#000000ff'}
       />
    </View>
  )
}

const styles = StyleSheet.create({})
