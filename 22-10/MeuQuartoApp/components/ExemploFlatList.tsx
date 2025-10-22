import { FlatList, StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function ExemploFlatList() {
    const dados = ["Maçã", "Banana", "Laranja", "Uva"]
  return (
    <View>
      <FlatList
      data={dados} // array onde os dados seran exibidos
        keyExtractor={( index) => index.toString()}  // extrai a chave unica de cada item
        renderItem={ ({item}) => <Text>{item}</Text> }
      />
    </View>
  )
}

const styles = StyleSheet.create({})