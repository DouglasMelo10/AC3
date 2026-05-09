import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useContext } from 'react';
import { GastosContext } from '../../context/GastosContext';

export default function HomeScreen() {
  const { gastos, removerGasto } = useContext(GastosContext);

  const total = gastos.reduce((soma, item) => soma + item.valor, 0);

  return (
    <SafeAreaView style={styles.container}>

      <Text style={styles.titulo}>Seus Gastos</Text>

      <Text style={styles.total}>
        Total gasto: R$ {total}
      </Text>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => router.push('/modal')}
      >
        <Text style={styles.botaoTexto}>Adicionar gastos</Text>
      </TouchableOpacity>

      <FlatList
        data={gastos}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 30 }}
        renderItem={({ item }) => (
          <View style={styles.item}>

            <Text style={styles.descricao}>
              {item.descricao}
            </Text>

            <View style={styles.direita}>
              <Text style={styles.valor}>
                R$ {item.valor}
              </Text>

              <TouchableOpacity onPress={() => removerGasto(item.id)}>
                <Text style={styles.excluir}>Excluir</Text>
              </TouchableOpacity>
            </View>

          </View>
        )}
      />

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f8f9fb', // fundo mais moderno
  },

  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111',
    marginBottom: 8,
  },

  total: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 15,
  },

  botao: {
    backgroundColor: '#111',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
  },

  botaoTexto: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
  },

  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 10,
    marginBottom: 10,

    // sombra leve (Android + iOS)
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },

  descricao: {
    fontSize: 16,
    color: '#111',
    flex: 1,
  },

  direita: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  valor: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
  },

  excluir: {
    fontSize: 16,
    color: '#e20c0c',
    fontWeight: 'bold',
    flex: 1,
  },
});