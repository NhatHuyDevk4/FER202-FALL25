import React from 'react'
import { useNavigate } from 'react-router-dom';
import ProductDes from './ProductDes';

const ProductItem = ({ item }) => {
    const navigate = useNavigate();

    return (
        <div
            onClick={() => navigate(`/product/${item._id}`)}
            key={item.id}
            className="overflow-hidden transition-shadow duration-300 bg-white rounded-lg shadow-md cursor-pointer hover:shadow-xl"
        >
            <img
                src={item?.images?.url}
                alt={item.title}
                className="object-cover w-full h-48"
            />
            <div>
                <h3>{item.name}</h3>
            </div>
            <div className="p-4">
                <h3 className="mb-2 text-xl font-semibold text-gray-800">{item.title}</h3>
                <ProductDes description={item.description} />
                <p className="text-lg font-bold text-blue-600">${item.price}</p>
            </div>
        </div>
    )
}

export default ProductItem