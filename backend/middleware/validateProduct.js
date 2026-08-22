const Joi = require('joi');

const productValidationSchema = Joi.object({
    metaTitle: Joi.string().max(60).required().messages({
        'string.empty': 'Meta title is required',
        'string.max': 'Meta title cannot exceed 60 characters'
    }),
    productName: Joi.string().required().messages({
        'string.empty': 'Product name is required'
    }),
    urlSlug: Joi.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).required().messages({
        'string.empty': 'URL slug is required',
        'string.pattern.base': 'Slug can only contain lowercase letters, numbers, and hyphens'
    }),
    galleryImages: Joi.array().items(Joi.string().uri()).min(1).required().messages({
        'array.min': 'At least one gallery image URL is required',
        'string.uri': 'Image must be a valid URL'
    }),
    price: Joi.number().min(0).required(),
    discountedPrice: Joi.number().min(0).less(Joi.ref('price')).optional().messages({
        'number.less': 'Discounted price must be less than the regular price'
    }),
    description: Joi.string().required() 
});

const validateProduct = (req, res, next) => {
    const { error } = productValidationSchema.validate(req.body, { abortEarly: false });
    
    if (error) {
        const errorMessage = error.details.map(detail => detail.message).join(', ');
        return res.status(400).json({ message: errorMessage });
    }
    
    next();
};

module.exports = { validateProduct };