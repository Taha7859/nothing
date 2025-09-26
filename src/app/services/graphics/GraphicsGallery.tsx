import { useState } from 'react';
import ImageModal from './ImageModal';

interface Props {
  activeCategory: string;
}

const imagesMap: Record<string, string[]> = {
  Banners: ['/logo/13.webp'],
   Overlays: ['/logo/14.webp'],
    Panels: ['/logo/15.webp'],
    Alerts: ['/logo/16.webp'],
     Templates: ['/logo/17.webp'],
      'Custom Pack': ['/logo/18.webp']
};

const GraphicsGallery: React.FC<Props> = ({ activeCategory }) => {
  const images = imagesMap[activeCategory] || [];

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState('');

  const openModal = (src: string) => {
    setSelectedImage(src);
    setModalOpen(true);
  };

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {images.map((src, index) => (
          <div
            key={index}
            onClick={() => openModal(src)}
            className="cursor-pointer w-full h-48 relative overflow-hidden rounded-lg shadow"
          >
            <img src={src} alt="thumbnail" className="w-full h-full object-cover" />
          </div>
        ))}
      </div>

      <ImageModal
        isOpen={modalOpen}
        imageSrc={selectedImage}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
};

export default GraphicsGallery;
