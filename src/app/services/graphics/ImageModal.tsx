import React from 'react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  imageSrc: string;
}

const ImageModal: React.FC<Props> = ({ isOpen, onClose, imageSrc }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center"
      onClick={onClose}
    >
      <div
        className="max-w-4xl w-full relative"
        onClick={(e) => e.stopPropagation()} // Don't close when clicking inside
      >
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-white text-3xl font-bold z-50"
        >
          &times;
        </button>
        <img
          src={imageSrc}
          alt="Full Preview"
          className="w-full max-h-[90vh] object-contain rounded-lg shadow-lg"
        />
      </div>
    </div>
  );
};

export default ImageModal;
