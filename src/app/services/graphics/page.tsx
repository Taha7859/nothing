"use client"
import { useState } from 'react';
import GraphicsGallery from './GraphicsGallery';
import Link from 'next/link';
import { Pencil } from 'lucide-react';

const categories = [
  'Banners',
  'Overlays',
  'Panels',
  'Alerts',
  'Templates',
  'Custom Pack'
];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState('Banners');

  return (
    <div className="min-h-screen bg-white p-6">
      <h1 className="text-4xl font-bold text-center mb-2">Stream Graphics</h1>
      <p className="text-center text-gray-500 mb-6">
        Eye-catching banners, overlays, and alerts to level up stream
      </p>

      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-4 py-2 rounded-full text-sm font-medium border transition ${
              activeCategory === category
                ? 'bg-black text-white'
                : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-100'
            }`}
          >
            {category}
          </button>
        ))}
      </div>
      

      <GraphicsGallery activeCategory={activeCategory} />
      
      

         <Link
      href="/recuirment"
      className="flex overflow-hidden items-center text-sm font-medium
                 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring
                 disabled:pointer-events-none disabled:opacity-50 bg-black text-white shadow
                 hover:bg-black/90 h-9 px-4 py-2 max-w-60 whitespace-pre md:flex group relative w-full
                 justify-center gap-2 rounded-md transition-all duration-300 ease-out
                 hover:ring-2 hover:ring-black hover:ring-offset-2"
    >
      <span className="absolute right-0 -mt-12 h-32 w-8 translate-x-12 rotate-12 bg-white opacity-10 transition-all duration-1000 ease-out group-hover:-translate-x-40"></span>
       <Pencil />
      <span className="ml-1 font-semibold">Customize Your Own Design</span>
    </Link>
    </div>
  );
}
