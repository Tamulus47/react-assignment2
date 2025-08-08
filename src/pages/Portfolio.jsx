import { useState } from 'react';
import { faPlus } from '@fortawesome/free-solid-svg-icons';
import { faStar } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import imag1 from '../assets/images/poert1.png';
import imag2 from '../assets/images/port2.png';
import imag3 from '../assets/images/port3.png';

export default function Portfolio() {
    const [selectedImage, setSelectedImage] = useState(null);
    const images = [imag1, imag2, imag3, imag1, imag2, imag3];

    return (
        <div className="portfolio py-10 min-h-screen bg-white">
            <div className="container mx-auto px-4 flex flex-col items-center">
                <h2 className="font-bold text-3xl text-[#2c3e50] mb-4 text-center">PORTFOLIO COMPONENT</h2>

                <div className="flex items-center justify-center my-4 w-full">
                    <span className="inline-block w-20 h-1 bg-[#2c3e50]"></span>
                    <FontAwesomeIcon icon={faStar} className="text-[#2c3e50] mx-4 text-l" />
                    <span className="inline-block w-20 h-1 bg-[#2c3e50]"></span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-6 w-full">
                    {images.map((img, index) => (
                        <div key={index} className="relative group cursor-pointer rounded-lg overflow-hidden" onClick={() => setSelectedImage(img)}>
                            <img src={img} alt={`Portfolio ${index}`} className="w-full rounded-lg" />
                            <div className="absolute inset-0 bg-[rgba(26,188,156,0.8)] flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-800">
                                <FontAwesomeIcon icon={faPlus} fontSize={100} className="text-white" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {selectedImage && (
                <div className="fixed inset-0 bg-[rgba(13,110,253,0.25)] flex items-center justify-center z-50" onClick={() => setSelectedImage(null)}>
                    <div className="max-w-xl w-full relative" onClick={(e) => e.stopPropagation()}>
                        <img src={selectedImage} alt="Enlarged" className="w-full" />
                    </div>
                </div>
            )}
        </div>
    );
}
