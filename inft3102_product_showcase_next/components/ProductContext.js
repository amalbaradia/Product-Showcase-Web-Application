// components/ProductContext.js
import { createContext, useContext, useState } from 'react';

const ProductContext = createContext(null);

export function ProductProvider({ children, initialProducts = [] }) {
    const [products, setProducts] = useState(initialProducts);

    const value = { products, setProducts };

    return (
        <ProductContext.Provider value={value}>
            {children}
        </ProductContext.Provider>
    );
}

export function useProducts() {
    const ctx = useContext(ProductContext);
    if (!ctx) {
        throw new Error('useProducts must be used inside a ProductProvider');
    }
    return ctx;
}
