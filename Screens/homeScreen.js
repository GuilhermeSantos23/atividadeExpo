import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';
// Componentes básicos do React Native:
// - View: container para outros componentes (como div no HTML)
// - Text: exibe textos
// - Image: exibe imagens
// - ScrollView: permite rolagem do conteúdo
// - StyleSheet: para estilização

import Header from '../components/header';
// Importa nosso componente de cabeçalho personalizado

const HomeScreen = () => {
  // Componente da tela inicial
  return (
    <ScrollView style={styles.container}>
      {/* ScrollView permite rolar quando o conteúdo é maior que a tela */}
      <Header logo={require('../assets/Imagens/logo.jpg')} />
      {/* Componente Header com a logo */}
      
      <Image 
        source={require('../assets/Imagens/banner.jpg')} 
        style={styles.banner}
        resizeMode="cover"
        />
        {/* Imagem de banner com ajuste para cobrir o espaço */}
      
      
      <View style={styles.content}>
        {/* Container para o conteúdo textual */}
        <Text style={styles.title}>Bem-vindo à Nossa Marca</Text>
        {/* Texto com estilo de título */}
        <Text style={styles.text}>
          Aqui a prioridade é o cliente
        </Text>
        {/* Texto descritivo */}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  // Objeto de estilos (similar ao CSS)
  container: {
    flex: 1,            // Ocupa todo o espaço disponível
    backgroundColor: '#fff', // Fundo branco
  },
  banner: {
    width: '100%',      // Largura total
    height: 200,        // Altura fixa
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#333',
    textAlign: 'center',
  },
  text:{color:'#bcbcbc',
          textAlign:'center',}
  // ... outros estilos
});

export default HomeScreen;