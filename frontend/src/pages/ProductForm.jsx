// frontend/src/pages/ProductForm.jsx
import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import axiosInstance from '../api/axiosConfig';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css'; 
import toast from 'react-hot-toast';

const ProductForm = () => {
    const { id } = useParams(); 
    const navigate = useNavigate();
    
    // Form States
    const [formData, setFormData] = useState({
        metaTitle: '',
        productName: '',
        urlSlug: '',
        galleryImages: '', 
        price: '',
        discountedPrice: '',
        description: '' 
    });

    const isEditMode = Boolean(id); 

    useEffect(() => {
        if (isEditMode) {
            const fetchProduct = async () => {
                try {
                    const { data } = await axiosInstance.get(`/products/${id}`);
                    setFormData({
                        metaTitle: data.metaTitle,
                        productName: data.productName,
                        urlSlug: data.urlSlug,
                        galleryImages: data.galleryImages.join(', '), 
                        price: data.price,
                        discountedPrice: data.discountedPrice || '',
                        description: data.description
                    });
                } catch (error) {
                    toast.error('Failed to load product data');
                    navigate('/');
                }
            };
            fetchProduct();
        }
    }, [id, navigate, isEditMode]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleEditorChange = (content) => {
        setFormData({ ...formData, description: content });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        const imagesArray = formData.galleryImages
            .split(',')
            .map((url) => url.trim())
            .filter((url) => url !== '');

        const payload = {
            ...formData,
            galleryImages: imagesArray,
            price: Number(formData.price),
            discountedPrice: formData.discountedPrice ? Number(formData.discountedPrice) : undefined
        };

        try {
            if (isEditMode) {
                await axiosInstance.put(`/products/${id}`, payload);
                toast.success('Product updated successfully!');
            } else {
                await axiosInstance.post('/products', payload);
                toast.success('Product added successfully!');
            }
            navigate('/');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Error saving product');
        }
    };

    return (
        <div className="container mx-auto p-6 max-w-4xl">
            <div className="bg-white p-8 rounded shadow-md">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-800">
                        {isEditMode ? 'Edit Product' : 'Add New Product'}
                    </h2>
                    <Link to="/" className="text-gray-500 hover:text-gray-700">Cancel & Back</Link>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Meta Title */}
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Meta Title (Max 60 chars)</label>
                        <input type="text" name="metaTitle" value={formData.metaTitle} onChange={handleChange} required maxLength="60" className="w-full border p-2 rounded" placeholder="SEO Title" />
                    </div>

                    {/* Product Name & Slug Row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-gray-700 font-medium mb-1">Product Name</label>
                            <input type="text" name="productName" value={formData.productName} onChange={handleChange} required className="w-full border p-2 rounded" placeholder="e.g. Sony Headphones" />
                        </div>
                        <div>
                            <label className="block text-gray-700 font-medium mb-1">URL Slug</label>
                            <input type="text" name="urlSlug" value={formData.urlSlug} onChange={handleChange} required pattern="^[a-z0-9]+(?:-[a-z0-9]+)*$" className="w-full border p-2 rounded" placeholder="sony-headphones" title="Only lowercase letters, numbers, and hyphens allowed" />
                        </div>
                    </div>

                    {/* Prices Row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-gray-700 font-medium mb-1">Regular Price (₹)</label>
                            <input type="number" name="price" value={formData.price} onChange={handleChange} required min="0" className="w-full border p-2 rounded" placeholder="5000" />
                        </div>
                        <div>
                            <label className="block text-gray-700 font-medium mb-1">Discounted Price (₹) - Optional</label>
                            <input type="number" name="discountedPrice" value={formData.discountedPrice} onChange={handleChange} min="0" className="w-full border p-2 rounded" placeholder="4500" />
                        </div>
                    </div>

                    {/* Gallery Images */}
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Gallery Images (Comma separated URLs)</label>
                        <textarea name="galleryImages" value={formData.galleryImages} onChange={handleChange} required rows="2" className="w-full border p-2 rounded" placeholder="https://image1.jpg, https://image2.jpg"></textarea>
                    </div>

                    {/* Rich Text Editor (React-Quill) */}
                    <div className="mb-12">
                        <label className="block text-gray-700 font-medium mb-1">Product Description</label>
                        <div className="bg-white">
                            <ReactQuill 
                                theme="snow"
                                value={formData.description}
                                onChange={handleEditorChange}
                                className="h-48"
                            />
                        </div>
                    </div>

                    {/* Submit Button */}
                    <div className="pt-8">
                        <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded transition shadow">
                            {isEditMode ? 'Update Product' : 'Save Product'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ProductForm;