import React from "react"
import { View, Text, Image, StyleSheet } from "react-native"

const CartItemCard = ({ item }) => {

    return (

        <View style={styles.card}>

            <View style={styles.top}>

                <Image
                    source={item.product.image}
                    style={styles.image}
                />

                <View>

                    <Text style={styles.name}>
                        {item.product.name}
                    </Text>

                    <Text>
                        {item.product.description}
                    </Text>

                </View>

            </View>

            <View style={styles.bottom}>

                <Text>
                    Quantidade: {item.quantity}
                </Text>

                <Text>
                    Valor unitário: R$ {item.product.preco.toFixed(2)}
                </Text>

                <Text>
                    Total: R$ {item.getTotal().toFixed(2)}
                </Text>

            </View>

        </View>

    )

}

const styles = StyleSheet.create({

    card: {

        backgroundColor: "#f2f2f2",
        margin: 10,
        padding: 10,
        borderRadius: 10

    },

    top: {

        flexDirection: "row",
        marginBottom: 10

    },

    image: {

        width: 60,
        height: 60,
        marginRight: 10

    },

    name: {

        fontWeight: "bold"

    },

    bottom: {

        borderTopWidth: 1,
        borderColor: "#ddd",
        paddingTop: 5

    }

})

export default CartItemCard