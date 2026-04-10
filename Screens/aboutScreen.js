import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';
import Header from '../components/header';

const AboutScreen = () => {
  return (
    <ScrollView style={styles.container}>
      <Header logo={require('../assets/Imagens/logo.jpg')} />
      
      <View style={styles.content}>
        <Text style={styles.title}>Sobre Nossa Marca</Text>
        
        <Image 
          source={require('../assets/Imagens/logo.jpg')} 
          style={styles.image}
          resizeMode="cover"
        />
        
        <Text style={styles.text}>
   Fundada com o propósito de transformar a moda em uma experiência única, a Atelier/Mode nasceu da paixão por estilo, autenticidade e qualidade. Nossa marca é dedicada à criação de peças que unem sofisticação, conforto e identidade própria.

Valorizamos cada etapa do processo, desde a escolha criteriosa dos materiais até o acabamento final, garantindo produtos que refletem cuidado e excelência. Acreditamos que a moda vai além das tendências — ela é uma forma de expressão, personalidade e atitude.

Na Atelier/Mode, cada coleção é pensada para inspirar confiança e destacar a essência de quem veste nossas peças.
        </Text>
        
        <Text style={styles.subtitle}>Nossos Valores</Text>
        <Text style={styles.text}>
          • Qualidade acima dos demais{"\n"}
          • Sustentabilidade{"\n"}
          • Inovação {"\n"}
          • Satisfação do cliente
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  subtitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
    color: '#333',
  },
  text: {
    fontSize: 16,
    lineHeight: 24,
    color: '#666',
    marginBottom: 15,
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    marginBottom: 20,
  },
});

export default AboutScreen;