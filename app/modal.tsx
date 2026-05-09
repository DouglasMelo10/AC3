import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { useState, useContext } from 'react';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GastosContext } from '../context/GastosContext';

export default function Modal() {
  const { adicionarGasto } = useContext(GastosContext);

  const [descricao, setDescricao] = useState('');
  const [valor, setValor] = useState('');
  const [erro, setErro] = useState('');

  function salvar() {
    // aceita vírgula ou ponto
    const valorNumero = Number(valor.replace(',', '.'));

    const descricaoInvalida = descricao.trim() === '';
    const valorInvalido = isNaN(valorNumero) || valorNumero <= 0;

    if (descricaoInvalida || valorInvalido) {
      setErro('Digite uma descrição e um valor válido!');
      return;
    }

    setErro('');

    adicionarGasto({
      id: Date.now().toString(),
      descricao,
      valor: valorNumero,
    });

    router.back();
  }

  return (
    <SafeAreaView style={styles.container}>
      
      <View style={styles.card}>

        <Text style={styles.titulo}>Novo Gasto</Text>

        <TextInput
          placeholder="Descrição (ex: Conta de luz)"
          value={descricao}
          onChangeText={setDescricao}
          style={styles.input}
        />

        <TextInput
          placeholder="Valor (ex: 20)"
          value={valor}
          onChangeText={setValor}
          keyboardType="decimal-pad"
          style={styles.input}
        />

        {erro !== '' && (
          <Text style={styles.erro}>{erro}</Text>
        )}

        <TouchableOpacity style={styles.botao} onPress={salvar}>
          <Text style={styles.botaoTexto}>SALVAR</Text>
        </TouchableOpacity>

      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fb',
    justifyContent: 'center',
    padding: 20,
  },

  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,

    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },

  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#111',
  },

  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
    backgroundColor: '#fafafa',
  },

  erro: {
    color: 'red',
    marginBottom: 10,
    textAlign: 'center',
    fontWeight: '500',
  },

  botao: {
    backgroundColor: '#111',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },

  botaoTexto: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
  },
});