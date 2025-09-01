import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { galleryItems } from '@/data/hotelData';

const Gallery = () => {
  const [selectedItem, setSelectedItem] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'Todas' },
    { id: 'exterior', label: 'Exterior' },
    { id: 'rooms', label: 'Habitaciones' },
    { id: 'facilities', label: 'Instalaciones' },
    { id: 'dining', label: 'Gastronomía' },
  ];

  const filteredItems = selectedCategory === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedCategory);

  const openLightbox = (index: number) => {
    setSelectedItem(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setSelectedItem(null);
    document.body.style.overflow = 'unset';
  };

  const navigateLightbox = (direction: 'prev' | 'next') => {
    if (selectedItem === null) return;
    
    const newIndex = direction === 'prev' 
      ? selectedItem === 0 ? filteredItems.length - 1 : selectedItem - 1
      : selectedItem === filteredItems.length - 1 ? 0 : selectedItem + 1;
    
    setSelectedItem(newIndex);
  };

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Galería de <span className="bg-gradient-luxury bg-clip-text text-transparent">Imágenes</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Descubre la elegancia y el lujo que te espera en Hotel Luxury. 
            Cada espacio está diseñado para brindarte una experiencia única e inolvidable.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? 'luxury' : 'glass'}
              onClick={() => setSelectedCategory(category.id)}
              className="transition-all duration-300"
            >
              {category.label}
            </Button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <Card 
                className="group cursor-pointer glass-card border-glass-border overflow-hidden hover:shadow-hover transition-all duration-300"
                onClick={() => openLightbox(index)}
              >
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.caption}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="text-sm font-medium">{item.caption}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Lightbox */}
        <AnimatePresence>
          {selectedItem !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
              onClick={closeLightbox}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="relative max-w-4xl max-h-full"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={filteredItems[selectedItem]?.src}
                  alt={filteredItems[selectedItem]?.caption}
                  className="max-w-full max-h-[80vh] object-contain rounded-lg"
                />
                
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="text-lg font-medium text-center">
                    {filteredItems[selectedItem]?.caption}
                  </p>
                </div>

                {/* Navigation buttons */}
                <Button
                  variant="glass"
                  size="icon"
                  className="absolute top-1/2 -translate-y-1/2 left-4 bg-black/50 text-white border-white/20 hover:bg-black/70"
                  onClick={() => navigateLightbox('prev')}
                >
                  <ChevronLeft size={24} />
                </Button>
                
                <Button
                  variant="glass"
                  size="icon"
                  className="absolute top-1/2 -translate-y-1/2 right-4 bg-black/50 text-white border-white/20 hover:bg-black/70"
                  onClick={() => navigateLightbox('next')}
                >
                  <ChevronRight size={24} />
                </Button>

                {/* Close button */}
                <Button
                  variant="glass"
                  size="icon"
                  className="absolute top-4 right-4 bg-black/50 text-white border-white/20 hover:bg-black/70"
                  onClick={closeLightbox}
                >
                  <X size={24} />
                </Button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Gallery;