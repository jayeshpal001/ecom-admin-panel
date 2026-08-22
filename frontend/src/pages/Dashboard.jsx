import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axiosInstance from '../api/axiosConfig';
import toast from 'react-hot-toast';

const Dashboard = () => {
    const [products, setProducts] = useState([]);
    
    const fetchProducts = async () => {
        try {
            const { data } = await axiosInstance.get('/products');
            setProducts(data);
        } catch (error) {
            toast.error(error.response?.data?.message || 'Error fetching products');
            if (error.response?.status === 401) {
                localStorage.removeItem('userInfo');
                window.location.reload(); 
            }
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const deleteProduct = async (id) => {
        if (window.confirm("Are you sure you want to delete this product?")) {
            try {
                await axiosInstance.delete(`/products/${id}`);
                toast.success('Product deleted successfully');
                fetchProducts(); 
            } catch (error) {
                toast.error('Error deleting product');
            }
        }
    };

    return (
        <div className="w-full">
            {/* Products Table/Grid Container */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-gray-800">Your Products</h2>
                    <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-sm font-semibold">
                        {products.length} Items
                    </span>
                </div>
                
                {products.length === 0 ? (
                    <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
                        <p className="text-gray-500 font-medium mb-4">No products found. Start by adding one!</p>
                        <Link to="/product/new" className="text-blue-600 font-semibold hover:underline">
                            + Add your first product
                        </Link>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-50 text-gray-500 text-sm uppercase tracking-wider">
                                    <th className="p-4 font-semibold rounded-tl-lg">Image</th>
                                    <th className="p-4 font-semibold">Product Name</th>
                                    <th className="p-4 font-semibold">Price</th>
                                    <th className="p-4 font-semibold text-center rounded-tr-lg">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {products.map(product => (
                                    <tr key={product._id} className="hover:bg-gray-50 transition">
                                        <td className="p-4">
                                            <div className="w-12 h-12 rounded-lg border overflow-hidden bg-white">
                                                <img 
                                                    src={product.galleryImages[0]} 
                                                    alt={product.productName} 
                                                    className="w-full h-full object-cover" 
                                                />
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <span className="font-medium text-gray-900">{product.productName}</span>
                                        </td>
                                        <td className="p-4 text-gray-600 font-medium">
                                            ₹{product.price.toLocaleString()}
                                        </td>
                                        <td className="p-4 text-center space-x-4">
                                            <Link to={`/product/${product._id}`} className="text-blue-500 hover:text-blue-700 font-medium">
                                                View
                                            </Link>
                                            <Link to={`/product/edit/${product._id}`} className="text-yellow-500 hover:text-yellow-600 font-medium">
                                                Edit
                                            </Link>
                                            <button 
                                                onClick={() => deleteProduct(product._id)} 
                                                className="text-red-500 hover:text-red-700 font-medium"
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;