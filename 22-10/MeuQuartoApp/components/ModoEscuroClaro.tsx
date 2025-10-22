import React, {useState} from 'react'
import { View, Text, Switch, StyleSheet } from 'react-native'

export default function ModoEscuroClaro() {
    const[ativo, setAtivo] = useState<boolean>(false)
    const fundo= ativo ? '#333' : '#f5f5f5'
    const texto= ativo ? '#fff' : '#000'
  return (
 <View style={[styles.container , {backgroundColor: fundo}]}>
    <Text style={[styles.title, {color: texto}]}> Modo {ativo ? 'Escuro': 'Claro'}</Text>

    <Switch 
    value={ativo}
    onValueChange={setAtivo}
    trackColor={{false: '#ccc' , true: '#666'}} 
    thumbColor={ativo ? '#fff' : '#333'}
    />
    <Text style={[styles.switch, {color: texto}]}>{ativo ? 'Ativado' : 'Desativado'}</Text>
 </View>
  )
}

const styles= StyleSheet.create({
    container:{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    title:{
        fontSize: 24,
        fontWeight: 'bold',
        paddingBottom: 20,
    },
    switch:{
    fontSize: 18,
    }
})