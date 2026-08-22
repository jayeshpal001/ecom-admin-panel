// frontend/src/pages/ProductDetail.jsx
import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axiosInstance from '../api/axiosConfig';
import toast from 'react-hot-toast';

import ImageSlider from '../components/product/ImageSlider';
import Loader from '../components/common/Loader'; 

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    
    const [product, setProduct] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchProductDetails = async () => {
            try {
                setIsLoading(true);
                const { data } = await axiosInstance.get(`/products/${id}`);
                setProduct(data);
            } catch (error) {
                toast.error(error.response?.data?.message || 'Failed to fetch product details');
                navigate('/');
            } finally {
                setIsLoading(false);
            }
        };

        fetchProductDetails();
    }, [id, navigate]);

    if (isLoading) {
        return (
            <div className="container mx-auto p-6 max-w-6xl">
                 <Loader />
            </div>
        );
    }

    if (!product) return null;

    const hasDiscount = product.discountedPrice && product.discountedPrice < product.price;
    const discountPercent = hasDiscount 
        ? Math.round(((product.price - product.discountedPrice) / product.price) * 100) 
        : 0;

    return (
        <div className="container mx-auto p-6 max-w-6xl">
            <div className="mb-6">
                <Link to="/" className="text-blue-600 hover:text-blue-800 font-medium flex items-center gap-2">
                    &larr; Back to Dashboard
                </Link>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    
                    <div className="w-full">
                        <ImageSlider images={product.galleryImages} productName={product.productName} />
                    </div>

                    <div className="flex flex-col justify-start">
                        {/* SEO Tag */}
                        <span className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
                            {product.metaTitle}
                        </span>

                        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            {product.productName}
                        </h1>

                        <div className="flex items-end gap-4 mb-6 pb-6 border-b border-gray-100">
                            {hasDiscount ? (
                                <>
                                    <span className="text-3xl font-extrabold text-blue-600">
                                        ₹{product.discountedPrice.toLocaleString()}
                                    </span>
                                    <span className="text-lg text-gray-400 line-through mb-1">
                                        ₹{product.price.toLocaleString()}
                                    </span>
                                    <span className="bg-red-100 text-red-700 text-sm font-bold px-3 py-1 rounded-full mb-1">
                                        {discountPercent}% OFF
                                    </span>
                                </>
                            ) : (
                                <span className="text-3xl font-extrabold text-gray-900">
                                    ₹{product.price.toLocaleString()}
                                </span>
                            )}
                        </div>

                        <div>
                            <h3 className="text-lg font-bold text-gray-800 mb-3">Product Description</h3>
                            <div 
                                className="prose prose-sm sm:prose max-w-none text-gray-600"
                                dangerouslySetInnerHTML={{ __html: product.description }}
                            />
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default ProductDetail;