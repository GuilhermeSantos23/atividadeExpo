import React, { useState, useContext } from 'react'
import {
    View,
    Text,
    Image,
    FlatList,
    StyleSheet,
    TouchableOpacity
} from 'react-native'

import Produto from '../classes/produto'
import QuantityModal from '../components/QuantityModal'
import ProductCard from '../components/ProductCard'

import { CartContext } from '../context/CartContext'
import { MaterialCommunityIcons } from '@expo/vector-icons'

const products = [

    new Produto(
        '1',
        'Produto Premium',
        'Polo Preta...',
        require('../assets/Imagens/polo.jpeg'),
        10.00
    ),

    new Produto(
        '2',
        'Produto Premium',
        'Polo Amarela...',
        require('../assets/Imagens/poloamarela.jpg'),
        100.00
    ),

    new Produto(
        '3',
        'Produto Premium',
        'Polo Rosa...',
        require('../assets/Imagens/polorosa.jpg'),
        5.00
    ),

    new Produto(
        '4',
        'Produto Premium',
        'Polo Verde...',
        require('../assets/Imagens/poloverdegg.png'),
        70.00
    ),

    new Produto(
        '5',
        'Produto Premium',
        'Polo Azul...',
        require('../assets/Imagens/poloazul2.jpg'),
        40.00
    )

]

const ProductsScreen = () => {

    const [selectedProduct, setSelectedProduct] = useState(products[0])
    const [modalVisible, setModalVisible] = useState(false)

    const { addToCart } = useContext(CartContext)

    const handleAddToCart = (quantity) => {

        addToCart(selectedProduct, quantity)
        setModalVisible(false)

    }

    return (

        <View style={styles.container}>

            {/* Produto grande */}

            <View style={styles.selectedProduct}>

                <Image
                    source={selectedProduct.image}
                    style={styles.bigImage}
                />

                <View style={styles.info}>

                    <Text style={styles.productName}>
                        {selectedProduct.name}
                    </Text>

                    <Text style={styles.productDescription}>
                        {selectedProduct.description}
                    </Text>

                    <Text style={styles.price}>
                        R$ {selectedProduct.preco.toFixed(2)}
                    </Text>

                </View>

            </View>

            {/* Botão */}

            <TouchableOpacity
                style={styles.cartButton}
                onPress={() => setModalVisible(true)}
            >

                <MaterialCommunityIcons
                    name="cart"
                    size={24}
                    color="#fff"
                />

                <Text style={styles.cartText}>
                    Adicionar ao carrinho
                </Text>

            </TouchableOpacity>

            {/* Lista de produtos */}

            <FlatList
                data={products}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (

                    <ProductCard
                        product={item}
                        onPress={() => setSelectedProduct(item)}
                    />

                )}
            />

            <QuantityModal
                visible={modalVisible}
                product={selectedProduct}
                onClose={() => setModalVisible(false)}
                onConfirm={handleAddToCart}
            />

        </View>

    )

}

const styles = StyleSheet.create({

    container: {

        flex: 1,
        padding: 20,
        backgroundColor: "#fff"

    },

    selectedProduct: {

        flexDirection: "row",
        marginBottom: 20

    },

    bigImage: {

        width: 150,
        height: 150,
        marginRight: 20

    },

    info: {

        flex: 1,
        justifyContent: "center"

    },

    productName: {

        fontSize: 20,
        fontWeight: "bold"

    },

    productDescription: {

        color: "#666",
        marginVertical: 5

    },

    price: {

        fontSize: 18,
        fontWeight: "bold"

    },

    cartButton: {

        flexDirection: "row",
        backgroundColor: "#000",
        padding: 15,
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 6,
        marginBottom: 20

    },

    cartText: {

        color: "#fff",
        marginLeft: 10,
        fontSize: 16

    }

})

export default ProductsScreen