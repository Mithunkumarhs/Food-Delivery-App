import axios from "axios";
import { createContext, useEffect, useState } from "react";
import { fetchFoodList } from "../Service/foodService";


export const StoreContext = createContext(null);

export const StoreContextProvider = (props) => {

    const [foodList, setFoodList] = useState([]);
    const [quantity, setQuantity] = useState({});

    const increaseQty = (foodId) => {
        setQuantity((prev) => ({ ...prev, [foodId]: (prev[foodId] || 0) + 1}));
    };

    const decreaseQty = (foodId) => {
        setQuantity((prev) => ({ ...prev, [foodId]: prev[foodId] > 0 ? prev[foodId] - 1 : 0, }));
    };

    const removeFromCart = (foodId) => {
        setQuantity((prevQuantity) => {
            const updateQuantity = {...prevQuantity};
            delete updateQuantity[foodId];
            return updateQuantity;
        });
    };
   
    const contextValue = {
        foodList,
        quantity,
        increaseQty,
        decreaseQty,
        removeFromCart
    };

    useEffect(() => {
        async function loadData() {
            const data = await fetchFoodList();
            setFoodList(data);
        }
        loadData();  
    }, []);

    return (
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    );
};
