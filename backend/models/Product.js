const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    metaTitle: {
        type: String,
        required: [true, 'Please provide a meta title'],
        trim: true,
        maxlength: [60, 'Meta title cannot exceed 60 characters']
    },
    productName: {
        type: String,
        required: [true, 'Please provide a product name'],
        trim: true
    },
    urlSlug: {
        type: String,
        required: [true, 'Please provide a URL slug'],
        unique: true,
        trim: true,
        lowercase: true
    },
    galleryImages: {
        type: [String], 
        required: [true, 'Please provide at least one gallery image']
    },
    price: {
        type: Number,
        required: [true, 'Please provide a product price'],
        min: [0, 'Price cannot be negative']
    },
    discountedPrice: {
        type: Number,
        min: [0, 'Discounted price cannot be negative'],
        validate: {
            validator: function(value) {
                return value < this.price;
            },
            message: 'Discounted price must be strictly less than the regular price'
        }
    },
    description: {
        type: String, 
        required: [true, 'Please provide a product description']
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);