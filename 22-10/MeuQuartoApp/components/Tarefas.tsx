import React, {useState} from 'react'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Button, FlatList, StyleSheet, Text, TextInput, View } from 'react-native'

export default function Tarefas() {
    const [tarefas, setTarefas] = useState<string[]>([])
    const [novaTarefa, setNovaTarefa] = useState('')

    const adicionarTarefa = () => {
        if(novaTarefa.trim() === "") return
        setTarefas([...tarefas, novaTarefa])
        setNovaTarefa('')

    }
  return (
    <SafeAreaProvider>
     <SafeAreaView style={styles.container} >
        <TextInput 
        style={styles.input}
        placeholder='Digite uma tarefa'
        value={novaTarefa}
        onChangeText={setNovaTarefa}
        />

        <Button
        title='Adicionar Tarefa'
        onPress={adicionarTarefa}
        />
        
        <FlatList
        //"data" é a lista de itens que o FlatList vai renderizar
        //aqui estamos passando a variavel "tarefas", que é nosso array de strings
        data={tarefas}
        keyExtractor={(index) =>  index.toString()} 
        renderItem={({item, index}) => (
        <Text>
            {index +1}. {item}
        </Text>)}
        />
     </SafeAreaView>
     </SafeAreaProvider>
  )
}

const styles = StyleSheet.create({
    container:{
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',


    },
     input:{
   borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
    backgroundColor: "#fff"
     },

})
