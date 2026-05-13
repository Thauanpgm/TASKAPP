import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

type TaskItemProps = {
  titulo: string;
  concluida: boolean;
  onConcluir: () => void;
  onExcluir: () => void;
  onEditar: () => void;
};

// Componente que exibe cada tarefa da lista
export default function TaskItem({
  titulo, concluida, onConcluir, onExcluir, onEditar,
}: TaskItemProps) {
  return (
    // Card da tarefa — fica mais apagado quando concluída
    <View style={[styles.card, concluida && styles.cardConcluida]}>

      {/* Título — riscado se concluída */}
      <Text style={[styles.titulo, concluida && styles.tituloConcluido]}>
        {titulo}
      </Text>

      {/* Linha de botões de ação */}
      <View style={styles.actions}>
        <TouchableOpacity style={[styles.btn, styles.btnEditar]} onPress={onEditar}>
          <Text style={styles.btnTexto}>Editar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.btn, concluida ? styles.btnDesfazer : styles.btnConcluir]}
          onPress={onConcluir}
        >
          <Text style={styles.btnTexto}>{concluida ? 'Desfazer' : 'Concluir'}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.btn, styles.btnExcluir]} onPress={onExcluir}>
          <Text style={styles.btnTexto}>Excluir</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1E1E2E',
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    borderLeftWidth: 4,
    borderLeftColor: '#7C3AED',
  },
  cardConcluida: {
    opacity: 0.5,
    borderLeftColor: '#444',
  },
  titulo: {
    fontSize: 16,
    fontWeight: '600',
    color: '#E2E8F0',
    marginBottom: 12,
  },
  tituloConcluido: {
    textDecorationLine: 'line-through',
    color: '#666',
    fontStyle: 'italic',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  btn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  btnEditar:   { backgroundColor: '#334155' },
  btnConcluir: { backgroundColor: '#7C3AED' },
  btnDesfazer: { backgroundColor: '#475569' },
  btnExcluir:  { backgroundColor: '#7F1D1D' },
  btnTexto: {
    color: '#F1F5F9',
    fontSize: 12,
    fontWeight: '600',
  },
});