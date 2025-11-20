import React from 'react';
import { StyleSheet, Text, View, FlatList, Image, Button, Alert, ImageSourcePropType } from 'react-native';

// Definindo o tipo da pizza
interface Pizza {
  id: string;
  nome: string;
  descricao: string;
  valor: string;
  imagem: ImageSourcePropType;
}

// Importando imagens do assets
const pizzaImages = {
  pizza1: require('./assets/pizza5.jpg'),
  pizza2: require('./assets/pizza6.jpg'),
  pizza3: require('./assets/pizza17.jpg'),
  pizza4: require('./assets/pizza1.jpg'),
  pizza5: require('./assets/pizza8.jpg'),
  pizza6: require('./assets/pizza9.jpg'),
  pizza7: require('./assets/pizza4.jpg'),
  pizza8: require('./assets/pizza1.jpg'),
  pizza9: require('./assets/pizza8.jpg'),
  pizza10: require('./assets/pizza17.jpg'),
};

export default function App() {
  const pizzas: Pizza[] = [
    { id: '1', nome: 'Margherita', descricao: 'Molho de tomate, mussarela e manjericão.', valor: 'R$ 25,00', imagem: pizzaImages.pizza1 },
    { id: '2', nome: 'Pepperoni', descricao: 'Mussarela, pepperoni e orégano.', valor: 'R$ 30,00', imagem: pizzaImages.pizza2 },
    { id: '3', nome: 'Portuguesa', descricao: 'Mussarela, presunto, ovos e azeitonas.', valor: 'R$ 32,00', imagem: pizzaImages.pizza3 },
    { id: '4', nome: 'Quatro Queijos', descricao: 'Mussarela, gorgonzola, provolone e parmesão.', valor: 'R$ 35,00', imagem: pizzaImages.pizza4 },
    { id: '5', nome: 'Frango com Catupiry', descricao: 'Frango desfiado, catupiry e milho.', valor: 'R$ 33,00', imagem: pizzaImages.pizza5 },
    { id: '6', nome: 'Calabresa', descricao: 'Mussarela, calabresa fatiada e cebola.', valor: 'R$ 28,00', imagem: pizzaImages.pizza6 },
    { id: '7', nome: 'Marguerita Especial', descricao: 'Tomate, manjericão fresco e mussarela premium.', valor: 'R$ 27,00', imagem: pizzaImages.pizza7 },
    { id: '8', nome: 'Napolitana', descricao: 'Tomate, mussarela, alho e azeite.', valor: 'R$ 29,00', imagem: pizzaImages.pizza8 },
    { id: '9', nome: 'Veggie', descricao: 'Mussarela, pimentão, cebola, tomate e azeitonas.', valor: 'R$ 26,00', imagem: pizzaImages.pizza9 },
    { id: '10', nome: 'Bacon Supreme', descricao: 'Mussarela, bacon, cebola caramelizada e orégano.', valor: 'R$ 36,00', imagem: pizzaImages.pizza10 },
  ];

  const renderItem = ({ item }: { item: Pizza }) => (
    <View style={styles.itemContainer}>
      <Image source={item.imagem} style={styles.imagem} />
      <View style={styles.textContainer}>
        <Text style={styles.nome}>{item.nome}</Text>
        <Text style={styles.descricao}>{item.descricao}</Text>
        <Text style={styles.valor}>{item.valor}</Text>
      </View>
      <Button
        title="Adicionar Item"
        onPress={() => Alert.alert('Item Adicionado', `Você adicionou a pizza ${item.nome}`)}
        color="#ff6347"
      />
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Pizzaria Local</Text>
      <FlatList
        data={pizzas}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff8f0',
    paddingTop: 50,
    paddingHorizontal: 10,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#ff6347',
  },
  itemContainer: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
    marginBottom: 15,
    elevation: 2,
  },
  imagem: {
    width: '100%',
    height: 180,
    borderRadius: 10,
    marginBottom: 10,
  },
  textContainer: {
    marginBottom: 10,
  },
  nome: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  descricao: {
    fontSize: 16,
    color: '#555',
    marginBottom: 5,
  },
  valor: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ff6347',
  },
});
