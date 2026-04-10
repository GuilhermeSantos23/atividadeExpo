import React, { createContext, useState } from "react"
import CartItem from "../classes/CartItem"

export const CartContext = createContext()

export const CartProvider = ({ children }) => {

    const [cart, setCart] = useState([])

    const addToCart = (product, quantity) => {

        const item = new CartItem(product, quantity)

        setCart((prev) => [...prev, item])

    }

    return (

        <CartContext.Provider
            value={{
                cart,
                addToCart
            }}
        >

            {children}

        </CartContext.Provider>

    )

}