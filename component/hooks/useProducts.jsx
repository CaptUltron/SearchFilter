import { useState } from "react";

const useProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const clearProducts = () => {
        setProducts([]);
    };

    const getProductDetails = async (category) => {
        if (!category?.value) return;

        setLoading(true);
        setError(null);

        try {
            //  throw new Error("Testing error handling");
            const response = await fetch(
                `https://dummyjson.com/products/category/${category.value}`
            );

            if (!response.ok) {
                throw new Error("Failed to fetch products");
            }

            const data = await response.json();
            setProducts(data.products);
        } catch (err) {
            setError(err.message);
            setProducts([]);
        } finally {
            setLoading(false);
        }
    };

    return {
        products,
        loading,
        error,
        clearProducts,
        getProductDetails,
    };
};

export default useProducts;