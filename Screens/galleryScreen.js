import React from 'react';
import { View, Text, Image, FlatList, StyleSheet } from 'react-native';
import Header from '../components/header';

const images = [
  require('../assets/Imagens/vestido.jpeg'),
  require('../assets/Imagens/vestido2.jpg'),
  require('../assets/Imagens/vestido3.jpeg'),
  require('../assets/Imagens/vestido4.jpeg'),
  // Adicione mais imagens conforme necessário
];

const GalleryScreen = () => {
  return (
    <View style={styles.container}>
      <Header logo={require('../assets/Imagens/logo.jpg')} />
      
      <Text style={styles.title}>Galeria</Text>
      
      <FlatList
        data={images}
        keyExtractor={(item, index) => index.toString()}
        numColumns={2}
        renderItem={({ item }) => (
          <Image source={item} style={styles.galleryImage} />
        )}
        contentContainerStyle={styles.galleryContainer}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
    color: '#333',
  },
  galleryContainer: {
    padding: 10,
  },
  galleryImage: {
    width: '48%',
    height: 150,
    margin: '1%',
    borderRadius: 8,
  },
});

export default GalleryScreen;