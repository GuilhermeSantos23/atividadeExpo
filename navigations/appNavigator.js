import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { Ionicons } from '@expo/vector-icons'

import HomeScreen from '../Screens/homeScreen'
import AboutScreen from '../Screens/aboutScreen'
import ProductsScreen from '../Screens/productsScreen'
import GalleryScreen from '../Screens/galleryScreen'
import ContactScreen from '../Screens/contactScreen'
import CartScreen from '../Screens/cartScreen'

const Tab = createBottomTabNavigator()

const AppNavigator = () => {

  return (

    <Tab.Navigator
      screenOptions={({ route }) => ({

        tabBarIcon: ({ focused, color, size }) => {

          let iconName

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline'
          }

          else if (route.name === 'Sobre') {
            iconName = focused ? 'information-circle' : 'information-circle-outline'
          }

          else if (route.name === 'Produtos') {
            iconName = focused ? 'bag' : 'bag-outline'
          }

          else if (route.name === 'Galeria') {
            iconName = focused ? 'images' : 'images-outline'
          }

          else if (route.name === 'Contato') {
            iconName = focused ? 'mail' : 'mail-outline'
          }

          else if (route.name === 'Carrinho') {
            iconName = focused ? 'cart' : 'cart-outline'
          }

          return <Ionicons name={iconName} size={size} color={color} />

        },

        tabBarActiveTintColor: '#6200ee',
        tabBarInactiveTintColor: 'gray',
        headerShown: false,

      })}
    >

      <Tab.Screen name="Home" component={HomeScreen} />

      <Tab.Screen name="Sobre" component={AboutScreen} />

      <Tab.Screen name="Produtos" component={ProductsScreen} />

      <Tab.Screen name="Carrinho" component={CartScreen} />

      <Tab.Screen name="Galeria" component={GalleryScreen} />

      <Tab.Screen name="Contato" component={ContactScreen} />

    </Tab.Navigator>

  )

}

export default AppNavigator