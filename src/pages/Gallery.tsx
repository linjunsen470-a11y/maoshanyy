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
        highlights={galleryData.hero.highlights}
        backgroundImage={galleryData.hero.image}
        minHeight="60vh"
      />

      {/* Gallery */}
      <section className="py-20 lg:py-28">
        <div className="page-shell">
          <SectionTitle
            title="精选实景"
            subtitle="Real Photos"
            description="用镜头记录茅山颐园的每一处美好"
          />

          {/* Category Filter */}
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {galleryData.categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={cn(
                  'rounded-full px-4 py-2 text-sm font-medium transition-all',
                  activeCategory === category.id
                    ? 'bg-[#244634] text-white shadow-lg'
                    : 'bg-[#f5efe5] text-[#6B6B6B] hover:bg-[#ebe4d8]'
                )}
              >
                {category.name}
              </button>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {filteredImages.map((image, index) => (
              <div
                key={index}
                className={cn(
                  'group relative aspect-square cursor-pointer overflow-hidden rounded-[1.5rem] border border-[#e3d9cb] shadow-[0_18px_50px_rgba(40,40,32,0.12)]',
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
