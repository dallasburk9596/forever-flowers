import React, { useState, createContext } from "react";
import { ARRANGEMENTS } from "../../../../products";

export const ShopContext = createContext(null);

function getDefaultCart() {
    let cart = {};
    for (let i = 1; i < ARRANGEMENTS.length + 1; i++) {
        cart[i] = 0;
    }
    return cart;
}

function ShopContextProvider(props) {
    const [cartItems, setCartItems] = useState(getDefaultCart());
    
    function addToCart(itemId) {
        setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
    }

    function removeFromCart(itemId) {
        setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }));
    }

    function updateItemsCount(newAmount, itemId) {
        setCartItems((prev) => ({ ...prev, [itemId]: newAmount }));
    }

    function getTotalCartAmount() {
        let totalAmount = 0;
        for (const item in cartItems) {
            if (cartItems[item] > 0) {
                let itemInfo = ARRANGEMENTS.find((product) => product.id === Number(item));
                totalAmount += cartItems[item] * itemInfo.price;
            }
        }
        return totalAmount;
    }

    const ContextValue = {
        cartItems,
        addToCart,
        removeFromCart,
        updateItemsCount,
        getTotalCartAmount
    };

    return (
        <ShopContext.Provider value={ContextValue}>
        {props.children}
      </ShopContext.Provider>
    )
}

export default ShopContextProvider;