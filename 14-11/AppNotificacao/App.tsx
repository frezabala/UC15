import React, { useState, useEffect, JSX } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Alert,
  StyleSheet,
  ScrollView,
  Platform
} from 'react-native';
import * as Notifications from 'expo-notifications';

// Configurar o handler de notificações
 Notifications.setNotificationHandler({
   handleNotification: async () => ({
     // Exibe um alerta visual na tela (banner)
     shouldShowAlert: true,
     // Reproduz som de notificação (se houver)
     shouldPlaySound: true,
     // Não altera o "badge" do app (aquele número no ícone)
     shouldSetBadge: false,
     // Mostra a notificação na parte superior (Android/iOS)
     shouldShowBanner: true,
     // Exibe na Central de Notificações (iOS 15+)
     shouldShowList: true,
   }),
 });

// Interfaces TypeScript
interface Lembrete {
  id: string;
  mensagem: string;
  segundos: number;
  dataAgendamento: string;
}

export default function LembreteApp() {
  const [mensagem, setMensagem] = useState<string>('');
  const [segundos, setSegundos] = useState<string>('');
  const [lembretes, setLembretes] = useState<Lembrete[]>([]);

  // Pedir permissão para notificações ao iniciar o app
  useEffect(() => {
    pedirPermissao();
  }, []);

  async function pedirPermissao(): Promise<void> {
    try {
      const { status: existingStatus } = await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;

      if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }

      if (finalStatus !== 'granted') {
        Alert.alert('Permissão negada', 'Não é possível enviar notificações sem permissão.');
        return;
      }

      // Configurar canal de notificação para Android
      if (Platform.OS === 'android') {
        await Notifications.setNotificationChannelAsync('default', {
          name: 'default',
          importance: Notifications.AndroidImportance.MAX,
          vibrationPattern: [0, 250, 250, 250],
          lightColor: '#FF231F7C',
        });
      }
    } catch (error) {
      console.error('Erro ao pedir permissão:', error);
    }
  }

  async function agendarLembrete(): Promise<void> {
    // Validações
    if (!mensagem.trim()) {
      Alert.alert('Erro', 'Por favor, digite uma mensagem para o lembrete.');
      return;
    }

    if (!segundos.trim()) {
      Alert.alert('Erro', 'Por favor, informe o tempo em segundos.');
      return;
    }

    const segundosNum = Number(segundos);
    if (isNaN(segundosNum) || segundosNum <= 0) {
      Alert.alert('Erro', 'Por favor, informe um número válido de segundos (maior que 0).');
      return;
    }

    try {
      // Agendar a notificação
      const identifier = await Notifications.scheduleNotificationAsync({
        content: {
          title: 'Lembrete!',
          body: mensagem,
          sound: true,
          priority: Notifications.AndroidNotificationPriority.HIGH,
        },
        trigger: {
           type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
          seconds: segundosNum,
          repeats: false,
        },
      });

      // Adicionar à lista de lembretes
      const novoLembrete: Lembrete = {
        id: identifier,
        mensagem: mensagem.trim(),
        segundos: segundosNum,
        dataAgendamento: new Date().toLocaleTimeString('pt-BR'),
      };

      setLembretes(prev => [novoLembrete, ...prev]);
      
      // Limpar os campos
      setMensagem('');
      setSegundos('');

      Alert.alert('Sucesso!', 'Lembrete agendado');
    } catch (error) {
      console.error('Erro ao agendar notificação:', error);
      Alert.alert('Erro', 'Não foi possível agendar o lembrete. Tente novamente.');
    }
  }

  async function cancelarTodos(): Promise<void> {
    try {
      await Notifications.cancelAllScheduledNotificationsAsync();
      setLembretes([]);
      Alert.alert('Cancelado', 'Todos os lembretes foram removidos.');
    } catch (error) {
      console.error('Erro ao cancelar notificações:', error);
      Alert.alert('Erro', 'Não foi possível cancelar os lembretes.');
    }
  }

  function renderizarLembrete({ item }: { item: Lembrete }): JSX.Element {
    return (
      <View style={styles.itemLembrete}>
        <Text style={styles.textoLembrete}> {item.mensagem}</Text>
        <Text style={styles.detalhesLembrete}>
           Toca em: {item.segundos} segundos
        </Text>
        <Text style={styles.detalhesLembrete}>
           Agendado: {item.dataAgendamento}
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}> Lembretes App</Text>
      
      <ScrollView style={styles.formulario}>
        <Text style={styles.label}>Digite seu lembrete:</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: Beber água..."
          value={mensagem}
          onChangeText={setMensagem}
          multiline
          maxLength={100}
        />

        <Text style={styles.label}>Tempo em segundos:</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: 10 ..."
          value={segundos}
          onChangeText={setSegundos}
          keyboardType="numeric"
          maxLength={6}
        />

        <TouchableOpacity style={styles.botaoAgendar} onPress={agendarLembrete}>
          <Text style={styles.textoBotao}> Agendar Lembrete</Text>
        </TouchableOpacity>

        {lembretes.length > 0 && (
          <TouchableOpacity style={styles.botaoCancelar} onPress={cancelarTodos}>
            <Text style={styles.textoBotao}> Cancelar Todos</Text>
          </TouchableOpacity>
        )}
      </ScrollView>

      <View style={styles.listaContainer}>
        <Text style={styles.subtitulo}>
          Lembretes Agendados: {lembretes.length}
        </Text>
        
        {lembretes.length === 0 ? (
          <Text style={styles.listaVazia}>
            Nenhum lembrete agendado. Adicione um acima!
          </Text>
        ) : (
          <FlatList
            data={lembretes}
            renderItem={renderizarLembrete}
            keyExtractor={item => item.id}
            style={styles.lista}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#70b9dbff',
    padding: 20,
    paddingTop: 60,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  subtitulo: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
    color: '#555',
  },
  formulario: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 5,
    color: '#333',
  },
  input: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
  },
  botaoAgendar: {
    backgroundColor: '#2a4f9eff',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  botaoCancelar: {
    backgroundColor: '#ee2b1dff',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  textoBotao: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  listaContainer: {
    flex: 1,
  },
  listaVazia: {
    textAlign: 'center',
    color: '#616161ff',
    fontSize: 16,
    marginTop: 20,
  },
  lista: {
    flex: 1,
  },
  itemLembrete: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#1e4c77ff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  textoLembrete: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 5,
    color: '#333',
  },
  detalhesLembrete: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
});