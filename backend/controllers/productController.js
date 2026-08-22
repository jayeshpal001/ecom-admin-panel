const Product = require('../models/Product');

exports.createProduct = async (req, res) => {
    try {
        const productData = { ...req.body, createdBy: req.user._id };
        
        const product = await Product.create(productData);
        res.status(201).json(product);
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ message: 'URL Slug already exists. Please choose another.' });
        }
        res.status(500).json({ message: error.message });
    }
};

exports.getProducts = async (req, res) => {
    try {

        const products = await Product.find({ createdBy: req.user._id }).sort({ createdAt: -1 });
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }
        if (product.createdBy.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'Not authorized to view this product' });
        }

        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateProduct = async (req, res) => {
    try {
        let product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }
        if (product.createdBy.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'Not authorized to update this product' });
        }

        product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true } 
        );

        res.status(200).json(product);
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ message: 'URL Slug already exists.' });
        }
        res.status(500).json({ message: error.message });
    }
};

exports.deleteProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }
        if (product.createdBy.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'Not authorized to delete this product' });
        }

        await product.deleteOne();
        res.status(200).json({ message: 'Product removed successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};