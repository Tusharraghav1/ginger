import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Eye, Sparkles } from 'lucide-react';
import { galleryApi } from '../services/api';
import SectionHeader from '../components/common/SectionHeader';

const Gallery = () => {
  const [images, setImages] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeLightboxIndex, setActiveLightboxIndex] = useState(null);
  const [loading, setLoading] = useState(true);

  const categories = [
    'All',
    'Restaurant Interior',
    'Food Photography',
    'Special Dishes',
    'Events & Celebrations',
    'Customer Moments',
    'Kitchen & Chefs'
  ];

  useEffect(() => {
    const fetchGallery = async () => {
      setLoading(true);
      try {
        const res = await galleryApi.getAll();
        if (res.data) setImages(res.data);
      } catch (err) {
        console.error('Error fetching gallery:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchGallery();
  }, []);

  // Filtered list
  const filteredImages = images.filter((img) => {
    if (selectedCategory === 'All') return true;
    return img.category === selectedCategory;
  });

  // Lightbox navigation
  const openLightbox = (index) => {
    setActiveLightboxIndex(index);
  };

  const closeLightbox = () => {
    setActiveLightboxIndex(null);
  };

  const nextImage = (e) => {
    e.stopPropagation();
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex((prev) => (prev + 1) % filteredImages.length);
    }
  };

  const prevImage = (e) => {
    e.stopPropagation();
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex((prev) => (prev - 1 + filteredImages.length) % filteredImages.length);
    }
  };

  return (
    <div className="pt-24 space-y-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
      {/* Header */}
      <div className="text-center pt-8 max-w-3xl mx-auto">
        <span className="text-xs uppercase tracking-[0.3em] text-[#C8A45D] font-semibold block mb-2">
          Visual Symphony
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl font-medium text-white mb-4">
          The Ginger Gallery
        </h1>
        <p className="text-sm sm:text-base text-[#C7C0B4] font-light">
          Immerse yourself in our architectural opulence, sizzling chef creations, and celebratory moments.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center justify-center gap-2 flex-wrap pb-4">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full text-xs font-medium uppercase tracking-wider transition-all border ${
              selectedCategory === cat
                ? 'bg-[#C8A45D] text-black font-medium border-transparent shadow-lg'
                : 'bg-[#12100E] text-[#C7C0B4] border-white/10 hover:border-[#C8A45D]/50 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <div key={n} className="aspect-square bg-[#12100E] rounded-sm animate-pulse border border-white/10" />
          ))}
        </div>
      ) : filteredImages.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredImages.map((img, index) => (
            <div
              key={img._id}
              onClick={() => openLightbox(index)}
              className="group relative aspect-square rounded-sm overflow-hidden border border-white/10 bg-[#12100E] cursor-pointer hover:border-[#C8A45D]/50 transition-all "
            >
              <img
                src={img.imageUrl}
                alt={img.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                <span className="text-[10px] uppercase tracking-wider text-[#C8A45D] font-semibold mb-1">
                  {img.category}
                </span>
                <h3 className="font-serif text-sm font-medium text-white line-clamp-1">
                  {img.title}
                </h3>
                {img.caption && (
                  <p className="text-[11px] text-[#C7C0B4] line-clamp-2 mt-1 font-light">
                    {img.caption}
                  </p>
                )}
                <div className="mt-3 flex items-center gap-1 text-[11px] text-[#E6DDD0] font-medium">
                  <Eye className="w-3.5 h-3.5" /> Click to enlarge
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-[#12100E] rounded-sm border border-white/10 p-8">
          <p className="text-[#C7C0B4] text-sm">No images found in this category.</p>
        </div>
      )}

      {/* Lightbox Modal */}
      {activeLightboxIndex !== null && filteredImages[activeLightboxIndex] && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-in fade-in duration-200"
          onClick={closeLightbox}
        >
          {/* Close button */}
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 z-10 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
            aria-label="Close image lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Navigation Prev */}
          <button
            onClick={prevImage}
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 text-white hover:bg-[#C8A45D] hover:text-black transition-colors"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Main Lightbox Image & Info */}
          <div
            className="relative max-w-5xl max-h-[85vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={filteredImages[activeLightboxIndex].imageUrl}
              alt={filteredImages[activeLightboxIndex].title}
              className="max-h-[70vh] w-auto max-w-full object-contain rounded-xl border border-white/10 shadow-2xl"
            />
            <div className="mt-4 text-center max-w-xl">
              <span className="text-xs uppercase tracking-widest text-[#C8A45D] font-semibold">
                {filteredImages[activeLightboxIndex].category} ({activeLightboxIndex + 1} of {filteredImages.length})
              </span>
              <h2 className="font-serif text-xl sm:text-2xl font-medium text-white mt-1">
                {filteredImages[activeLightboxIndex].title}
              </h2>
              {filteredImages[activeLightboxIndex].caption && (
                <p className="text-xs sm:text-sm text-[#C7C0B4] font-light mt-1">
                  {filteredImages[activeLightboxIndex].caption}
                </p>
              )}
            </div>
          </div>

          {/* Navigation Next */}
          <button
            onClick={nextImage}
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 text-white hover:bg-[#C8A45D] hover:text-black transition-colors"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </div>
  );
};

export default Gallery;
