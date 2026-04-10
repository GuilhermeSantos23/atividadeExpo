import React, { useState, useEffect } from 'react'
import {View,Text,Modal,StyleSheet,TouchableOpacity,TextInput, Image} from 'react-native'

const QuantityModal = ({ visible, product, onClose, onConfirm }) => {

    const [quantity, setQuantity] = useState("1")

    useEffect(() => {
        setQuantity("1")
    }, [product])

    const total = product ? product.preco * Number(quantity || 0) : 0

    return (

        <Modal
            visible={visible}
            transparent
            animationType="fade"
        >

            <View style={styles.overlay}>

                <View style={styles.modalBox}>

                    <Text style={styles.title}>
                        Adicionar ao carrinho
                    </Text>

                    {/* Card do produto */}

                    <View style={styles.card}>

                        <Image
                            source={product?.image}
                            style={styles.image}
                        />

                        <View>

                            <Text style={styles.name}>
                                {product?.name}
                            </Text>

                            <Text>
                                R$ {product?.preco.toFixed(2)}
                            </Text>

                        </View>

                    </View>

                    <Text style={styles.label}>
                        Quantidade
                    </Text>

                    <TextInput
                        style={styles.input}
                        keyboardType="numeric"
                        value={quantity}
                        onChangeText={setQuantity}
                    />

                    <Text style={styles.total}>
                        Total: R$ {total.toFixed(2)}
                    </Text>

                    <View style={styles.buttons}>

                        <TouchableOpacity
                            onPress={onClose}
                            style={styles.cancel}
                        >
                            <Text>Cancelar</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.confirm}
                            onPress={() => {

                                onConfirm(Number(quantity))
                                setQuantity("1")

                            }}
                        >
                            <Text style={{ color: "#fff" }}>
                                Confirmar
                            </Text>
                        </TouchableOpacity>

                    </View>

                </View>

            </View>

        </Modal>

    )

}

const styles = StyleSheet.create({

    overlay: {

        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "rgba(0,0,0,0.5)"

    },

    modalBox: {

        width: 320,
        backgroundColor: "#fff",
        padding: 20,
        borderRadius: 10

    },

    title: {

        fontSize: 20,
        fontWeight: "bold",
        marginBottom: 15,
        textAlign: "center"

    },

    card: {

        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#f2f2f2",
        padding: 10,
        borderRadius: 8,
        marginBottom: 10

    },

    image: {

        width: 50,
        height: 50,
        marginRight: 10

    },

    name: {

        fontWeight: "bold"

    },

    label: {

        marginTop: 10

    },

    input: {

        borderWidth: 1,
        borderColor: "#ccc",
        marginTop: 5,
        padding: 6,
        borderRadius: 5

    },

    total: {

        marginTop: 10,
        fontWeight: "bold"

    },

    buttons: {

        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 20

    },

    cancel: {

        padding: 10

    },

    confirm: {

        backgroundColor: "#000",
        padding: 10,
        borderRadius: 5

    }

})

export default QuantityModal