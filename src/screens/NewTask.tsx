import React, { useEffect, useState } from 'react';
import {
  View, Text, TextInput, StyleSheet,
  TouchableOpacity, Alert, StatusBar,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@taskapp:tarefas';

// Tela dupla: cria ou edita tarefas
// Se receber `tarefa` nos parâmetros → modo edição; senão → modo criação
export default function NewTask({ route, navigation }: any) {
  const tarefa = route.params?.tarefa;

  const [titulo, setTitulo] = useState('');

  // Se for edição, preenche o campo com o título existente
  useEffect(() => {
    if (tarefa) setTitulo(tarefa.titulo);
  }, [tarefa]);

  const salvarTarefa = async () => {
    if (titulo.trim() === '') {
      Alert.alert('Atenção', 'Digite o título da tarefa.');
      return;
    }

    try {
      const dadosSalvos = await AsyncStorage.getItem(STORAGE_KEY);
      const tarefas = dadosSalvos ? JSON.parse(dadosSalvos) : [];
      let tarefasAtualizadas = [];

      if (tarefa) {
        // Edição: substitui só a tarefa alterada, mantém as demais
        tarefasAtualizadas = tarefas.map((item: any) =>
          item.id === tarefa.id ? { ...item, titulo } : item
        );
      } else {
        // Criação: monta objeto novo e adiciona ao final da lista
        const novaTarefa = {
          id: Date.now().toString(),
          titulo,
          concluida: false,
        };
        tarefasAtualizadas = [...tarefas, novaTarefa];
      }

      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tarefasAtualizadas));
      navigation.goBack();   // volta para a HomeScreen
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível salvar a tarefa.');
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0F0F1A" />

      {/* Título muda conforme o modo */}
      <Text style={styles.title}>
        {tarefa ? 'Editar Tarefa' : 'Nova Tarefa'}
      </Text>

      {/* Campo de título */}
      <Text style={styles.label}>Título</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: Estudar para a prova"
        placeholderTextColor="#555"
        value={titulo}
        onChangeText={setTitulo}
      />

      {/* Botão principal de salvar */}
      <TouchableOpacity style={styles.btnSalvar} onPress={salvarTarefa}>
        <Text style={styles.btnSalvarTexto}>
          {tarefa ? 'Salvar alterações' : 'Salvar tarefa'}
        </Text>
      </TouchableOpacity>

      {/* Botão secundário de cancelar */}
      <TouchableOpacity style={styles.btnCancelar} onPress={() => navigation.goBack()}>
        <Text style={styles.btnCancelarTexto}>Cancelar</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F0F1A',
    padding: 24,
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#E2E8F0',
    marginBottom: 32,
    textAlign: 'center',
  },
  label: {
    color: '#A78BFA',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 6,
    marginLeft: 4,
  },
  input: {
    backgroundColor: '#1E1E2E',
    borderRadius: 10,
    padding: 14,
    color: '#E2E8F0',
    fontSize: 15,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#2D2D44',
  },
  btnSalvar: {
    backgroundColor: '#7C3AED',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  btnSalvarTexto: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
  },
  btnCancelar: {
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 10,
  },
  btnCancelarTexto: {
    color: '#666',
    fontSize: 14,
  },
});