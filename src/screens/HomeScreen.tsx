import React, { useState, useCallback } from 'react';
import {
  FlatList, Text, View, StyleSheet,
  TouchableOpacity, StatusBar,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import TaskItem from '../components/TaskItem';

const STORAGE_KEY = '@taskapp:tarefas';

// Tipo que define a estrutura de cada tarefa
export type Tarefa = {
  id: string;
  titulo: string;
  concluida: boolean;
};

export default function HomeScreen({ navigation }: any) {
  // Estado principal: guarda a lista de tarefas em memória
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);

  // Busca as tarefas salvas no armazenamento local do celular
  const carregarTarefas = async () => {
    try {
      const dadosSalvos = await AsyncStorage.getItem(STORAGE_KEY);
      if (dadosSalvos) {
        setTarefas(JSON.parse(dadosSalvos));
      } else {
        const listaInicial: Tarefa[] = [
          { id: '1', titulo: 'Estudar React Native', concluida: false },
          { id: '2', titulo: 'Criar primeira tela',  concluida: false },
          { id: '3', titulo: 'Montar lista de tarefas', concluida: false },
        ];
        setTarefas(listaInicial);
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(listaInicial));
      }
    } catch (error) {
      console.log('Erro ao carregar tarefas:', error);
    }
  };

  // Atualiza o estado e salva no storage ao mesmo tempo
  const salvarTarefas = async (novaLista: Tarefa[]) => {
    try {
      setTarefas(novaLista);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(novaLista));
    } catch (error) {
      console.log('Erro ao salvar tarefas:', error);
    }
  };

  // Alterna concluída/não concluída sem modificar o array original (map)
  const concluirTarefa = async (id: string) => {
    const novaLista = tarefas.map((t) =>
      t.id === id ? { ...t, concluida: !t.concluida } : t
    );
    await salvarTarefas(novaLista);
  };

  // Remove a tarefa da lista pelo id (filter)
  const excluirTarefa = async (id: string) => {
    const novaLista = tarefas.filter((t) => t.id !== id);
    await salvarTarefas(novaLista);
  };

  // Navega para a tela de edição passando a tarefa selecionada
  const editarTarefa = (tarefa: Tarefa) => {
    navigation.navigate('NewTask', { tarefa });
  };

  // Recarrega a lista toda vez que a tela aparecer (ex: ao voltar da edição)
  useFocusEffect(
    useCallback(() => {
      carregarTarefas();
    }, [])
  );

  const total      = tarefas.length;
  const concluidas = tarefas.filter((t) => t.concluida).length;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0F0F1A" />

      {/* Cabeçalho com título e contador de progresso */}
      <View style={styles.header}>
        <Text style={styles.title}>Minhas Tarefas</Text>
        <Text style={styles.resumo}>{concluidas}/{total} concluídas</Text>
      </View>

      {/* Botão para adicionar nova tarefa */}
      <TouchableOpacity
        style={styles.btnAdicionar}
        onPress={() => navigation.navigate('NewTask')}
      >
        <Text style={styles.btnAdicionarTexto}>+ Nova Tarefa</Text>
      </TouchableOpacity>

      {/* FlatList renderiza apenas os itens visíveis — melhor que ScrollView */}
      <FlatList
        data={tarefas}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.lista}
        ListEmptyComponent={
          <Text style={styles.vazio}>Nenhuma tarefa ainda. Adicione uma!</Text>
        }
        renderItem={({ item }) => (
          <TaskItem
            titulo={item.titulo}
            concluida={item.concluida}
            onConcluir={() => concluirTarefa(item.id)}
            onExcluir={() => excluirTarefa(item.id)}
            onEditar={() => editarTarefa(item)}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F0F1A',
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#E2E8F0',
  }, 
  resumo: {
    fontSize: 13,
    color: '#A78BFA',
  },
  btnAdicionar: {
    backgroundColor: '#7C3AED',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 24,
  },
  btnAdicionarTexto: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
  },
  lista: {
    paddingBottom: 40,
  },
  vazio: {
    textAlign: 'center',
    color: '#555',
    marginTop: 60,
    fontSize: 14,
  },
});