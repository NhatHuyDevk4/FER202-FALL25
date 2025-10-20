import React, { useEffect, useState } from 'react';
import { productApi } from '../service/product';
import ProductItem from './ProductItem';

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchProductApiAsync = async () => {
        setLoading(true);
        try {
            const data = await productApi.getAllProducts();
            setProducts(data.data);
        } catch (error) {
            console.error('Error fetching products:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const timer = setTimeout(() => {
            fetchProductApiAsync();
        }, 1000);

        return () => clearTimeout(timer); // Cleanup timeout
    }, []);


    console.log('products', products);

    return (
        <div className="container px-4 py-8 mx-auto">
            <h2 className="mb-8 text-3xl font-bold text-center text-gray-800">Product List</h2>

            {loading ? (
                <div className="text-lg text-center text-gray-500">Loading products...</div>
            ) : (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {products?.map((item) => (
                        <ProductItem key={item._id} item={item} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default ProductList;
