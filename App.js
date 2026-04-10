import React from 'react'
import { NavigationContainer } from '@react-navigation/native'

import AppNavigator from './navigations/appNavigator'
import { CartProvider } from './context/CartContext'

export default function App() {

  return (

    <CartProvider>

      <NavigationContainer>

        <AppNavigator />

      </NavigationContainer>

    </CartProvider>

  )

}