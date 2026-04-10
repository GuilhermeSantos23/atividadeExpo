import React from "react"
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native"

const ProductCard = ({ product, onPress }) => {

    return (

        <TouchableOpacity
            style={styles.card}
            onPress={onPress}
        >

            <Image
                source={product.image}
                style={styles.image}
            />

            <View>

                <Text style={styles.name}>
                    {product.name}
                </Text>

                <Text>
                    R$ {product.preco.toFixed(2)}
                </Text>

            </View>

        </TouchableOpacity>

    )

}

const styles = StyleSheet.create({

    card: {

        flexDirection: "row",
        backgroundColor: "#f2f2f2",
        padding: 10,
        marginVertical: 5,
        borderRadius: 8

    },

    image: {

        width: 50,
        height: 50,
        marginRight: 10

    },

    name: {

        fontWeight: "bold"

    }

})

export default ProductCard