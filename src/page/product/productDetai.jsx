import React, { useEffect, useState } from 'react';
// Import icons
import { FaShoppingCart, FaStar, FaStarHalfAlt, FaRegStar, FaPlus, FaMinus } from 'react-icons/fa';
import { useParams } from 'react-router-dom';
import { productApi } from '../../service/product';

// Component để hiển thị đánh giá bằng sao
const StarRating = ({ rating, count }) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            stars.push(<FaStar key={i} className="text-yellow-400" />);
        } else if (i === Math.ceil(rating) && !Number.isInteger(rating)) {
            stars.push(<FaStarHalfAlt key={i} className="text-yellow-400" />);
        } else {
            stars.push(<FaRegStar key={i} className="text-gray-300" />);
        }
    }
    return (
        <div className="flex items-center space-x-2">
            <div className="flex">{stars}</div>
            <span className="text-sm text-gray-500">({count} đánh giá)</span>
        </div>
    );
};

const ProductDetailPage = () => {
    // Trong ứng dụng thực tế, bạn sẽ dùng: const { product } = props;
    const { id } = useParams();

    const [product, setProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);


    const fetchProductById = async (productId) => {
        try {
            const res = await productApi.getProductById(id);
            setProduct(res.product);
            console.log('Product details:', res);
        } catch (error) {
            console.error('Error fetching product details:', error);
        }
    }


    // Tính toán giá sau khi giảm
    const discountedPrice = product?.price * (1 - product?.discount / 100);

    const handleQuantityChange = (amount) => {
        setQuantity(prev => {
            const newQuantity = prev + amount;
            if (newQuantity < 1) return 1;
            if (newQuantity > product.stock) return product.stock;
            return newQuantity;
        });
    };

    useEffect(() => {
        fetchProductById(id);
    }, [])


    return (
        <div className="min-h-screen px-4 py-12 bg-gray-100 sm:px-6 lg:px-8">
            <div className="container max-w-6xl p-8 mx-auto bg-white rounded-lg shadow-xl">
                <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
                    {/* Phần hình ảnh sản phẩm */}
                    <div>
                        <div className="flex space-x-2">
                            <img
                                src={product?.images?.url}
                                alt={product?.name}
                                className="object-cover border rounded-lg cursor-pointer"
                            />
                        </div>
                    </div>

                    {/* Phần thông tin và hành động */}
                    <div>
                        <span className="text-sm font-semibold text-blue-600 uppercase">{product?.brand}</span>
                        <h1 className="mt-2 mb-4 text-3xl font-bold text-gray-900 md:text-4xl">{product?.name}</h1>

                        <div className="mb-4">
                            <StarRating rating={product?.ratings?.average} count={product?.ratings?.count} />
                        </div>

                        <p className="mb-6 text-gray-600">{product?.description}</p>

                        <div className="p-4 mb-6 rounded-lg bg-gray-50">
                            <div className="flex items-baseline mb-2">
                                <span className="text-3xl font-bold text-blue-600">
                                    {discountedPrice?.toLocaleString('vi-VN')} ₫
                                </span>
                                {product?.discount > 0 && (
                                    <span className="ml-3 text-lg text-gray-500 line-through">
                                        {product.price.toLocaleString('vi-VN')} ₫
                                    </span>
                                )}
                            </div>
                            {product?.discount > 0 && (
                                <div className="text-sm">
                                    <span className="px-2 py-1 font-semibold text-white bg-red-500 rounded-md">
                                        -{product?.discount}%
                                    </span>
                                </div>
                            )}
                        </div>

                        <div className="mb-6">
                            <span className={`text-sm font-semibold ${product?.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                                {product?.stock > 0 ? `Còn hàng (${product.stock} sản phẩm)` : 'Hết hàng'}
                            </span>
                        </div>

                        {/* Bộ chọn số lượng */}
                        <div className="flex items-center mb-8 space-x-4">
                            <span className="font-semibold">Số lượng:</span>
                            <div className="flex items-center border border-gray-300 rounded-md">
                                <button onClick={() => handleQuantityChange(-1)} className="px-3 py-2 text-gray-600 transition hover:bg-gray-100 rounded-l-md">
                                    <FaMinus size={12} />
                                </button>
                                <span className="px-4 py-1 font-semibold">{quantity}</span>
                                <button onClick={() => handleQuantityChange(1)} className="px-3 py-2 text-gray-600 transition hover:bg-gray-100 rounded-r-md">
                                    <FaPlus size={12} />
                                </button>
                            </div>
                        </div>

                        {/* Các nút hành động */}
                        <div className="flex flex-col gap-4 sm:flex-row">
                            <button className="flex items-center justify-center flex-1 px-6 py-3 font-bold text-white transition-transform transform bg-blue-600 rounded-lg shadow-lg hover:bg-blue-700 hover:scale-105">
                                <FaShoppingCart className="mr-2" />
                                Thêm vào giỏ hàng
                            </button>
                            <button className="flex items-center justify-center flex-1 px-6 py-3 font-bold text-white transition-transform transform bg-green-500 rounded-lg shadow-lg hover:bg-green-600 hover:scale-105">
                                Mua ngay
                            </button>
                        </div>

                        {/* Tags */}
                        <div className="mt-8">
                            <span className="font-semibold text-gray-700">Tags: </span>
                            {product?.tags?.map(tag => (
                                <span key={tag} className="inline-block px-3 py-1 mb-2 mr-2 text-sm font-semibold text-gray-700 bg-gray-200 rounded-full">
                                    #{tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetailPage;