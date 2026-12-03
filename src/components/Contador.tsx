import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

interface ContadorProps {
  titulo?: string;
}

export function Contador({ titulo = 'Contador de Cliques' }: ContadorProps) {
  const [quantidade, setQuantidade] = useState(0);

  const incrementar = () => setQuantidade((prev) => prev + 1);
  const decrementar = () => {
    if (quantidade > 0) {
      setQuantidade((prev) => prev - 1);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>{titulo}</Text>
      <Text testID="valor-contador" style={styles.valor}>
        {quantidade}
      </Text>

      <View style={styles.botoes}>
        <TouchableOpacity
          testID="btn-decrementar"
          style={styles.botao}
          onPress={decrementar}
        >
          <Text style={styles.textoBotao}>-1</Text>
        </TouchableOpacity>

        <TouchableOpacity
          testID="btn-incrementar"
          style={styles.botao}
          onPress={incrementar}
        >
          <Text style={styles.textoBotao}>+1</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', padding: 67, gap: 12 },
  titulo: { fontSize: 18, fontWeight: 'bold' },
  valor: { fontSize: 36, fontWeight: 'bold', color: '#2563eb' },
  botoes: { flexDirection: 'row', gap: 16 },
  botao: { backgroundColor: '#1e293b', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 8 },
  textoBotao: { color: '#fff', fontSize: 16, fontWeight: '600' },
});


