import { useState } from 'react';

const ImageSlider = ({ images, productName }) => {
    const [mainImage, setMainImage] = useState(images[0]);

    if (!images || images.length === 0) {
        return <div className="text-gray-500 italic">No images available for this product.</div>;
    }

    return (
        <div className="flex flex-col gap-4">
            <div className="w-full h-96 rounded-lg overflow-hidden border bg-white flex items-center justify-center shadow-sm">
                <img 
                    src={mainImage} 
                    alt={productName} 
                    className="max-h-full max-w-full object-contain transition-opacity duration-300"
                />
            </div>

            <div className="flex gap-2 overflow-x-auto py-2">
                {images.map((image, index) => (
                    <button 
                        key={index}
                        onClick={() => setMainImage(image)}
                        className={`flex-shrink-0 w-20 h-20 border-2 rounded-md overflow-hidden transition-all duration-200 ${
                            mainImage === image ? 'border-blue-500 scale-105 shadow-md' : 'border-gray-200 hover:border-blue-300 opacity-70 hover:opacity-100'
                        }`}
                        aria-label={`View image ${index + 1}`}
                    >
                        <img 
                            src={image} 
                            alt={`Thumbnail ${index + 1}`} 
                            className="w-full h-full object-cover"
                        />
                    </button>
                ))}
            </div>
        </div>
    );
};

export default ImageSlider;