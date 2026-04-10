import React, { useContext } from "react"
import { View, FlatList, StyleSheet } from "react-native"

import { CartContext } from "../context/CartContext"
import CartItemCard from "../components/CartItemCard"

const CartScreen = () => {

    const { cart } = useContext(CartContext)

    return (

        <View style={styles.container}>

            <FlatList
                data={cart}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({ item }) => (

                    <CartItemCard item={item} />

                )}
            />

        </View>

    )

}

const styles = StyleSheet.create({

    container: {

        flex: 1,
        backgroundColor: "#fff"

    }

})

export default CartScreen