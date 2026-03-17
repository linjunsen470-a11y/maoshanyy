import { useState } from 'react';
import { galleryData } from '@/data/galleryData';
import { HeroSection } from '@/components/HeroSection';
import { SectionTitle } from '@/components/SectionTitle';
import { cn } from '@/lib/utils';

export function Gallery() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredImages =
    activeCategory === 'all'
      ? galleryData.images
      : galleryData.images.filter((img) => img.category === activeCategory);

  return (
    <main>
      {/* Hero */}
      <HeroSection
        title={galleryData.hero.title}
        subtitle={galleryData.hero.subtitle}
        description={galleryData.hero.description}
        backgroundImage={galleryData.hero.image}
        minHeight="60vh"
      />

      {/* Gallery */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <SectionTitle
            title="精选实景"
            description="用镜头记录茅山颐园的每一处美好"
          />

          {/* Category Filter */}
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {galleryData.categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={cn(
                  'px-4 py-2 rounded-full text-sm font-medium transition-colors',
                  activeCategory === category.id
                    ? 'bg-[#2D5A45] text-white'
                    : 'bg-[#FAF9F6] text-[#6B6B6B] hover:bg-[#E8F0E9]'
                )}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Image Grid */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredImages.map((image, index) => (
              <div
                key={index}
                className={cn(
                  'group relative aspect-square rounded-xl overflow-hidden cursor-pointer',
                  index % 5 === 0 && 'md:col-span-2 md:row-span-2'
                )}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors" />
                <div className="absolute bottom-0 left-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-white text-sm">{image.alt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
