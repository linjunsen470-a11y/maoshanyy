import { useState } from 'react';
import { galleryData } from '@/data/galleryData';
import { pageSEO, buildStructuredData } from '@/data/seoData';
import { HeroSection } from '@/components/HeroSection';
import { SectionTitle } from '@/components/SectionTitle';
import { cn } from '@/lib/utils';
import { SEO } from '@/components/SEO';

export function Gallery() {
  const [activeCategory, setActiveCategory] = useState('all');
  const seo = pageSEO.gallery;
  const structuredData = buildStructuredData({
    breadcrumbItems: [
      { name: '首页', url: '/' },
      { name: '实景展示', url: '/gallery' },
    ],
  });

  const filteredImages =
    activeCategory === 'all'
      ? galleryData.images
      : galleryData.images.filter((img) => img.category === activeCategory);

  return (
    <>
      <SEO
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
        ogImage={seo.ogImage}
        canonical="/gallery"
        structuredData={structuredData}
      />

      <main>
        <HeroSection
          title={galleryData.hero.title}
          subtitle={galleryData.hero.subtitle}
          description={galleryData.hero.description}
          highlights={galleryData.hero.highlights}
          backgroundImage={galleryData.hero.image}
          minHeight="60vh"
        />

        <section className="py-20 lg:py-24">
          <div className="page-shell">
            <SectionTitle
              title="先看这三组关键实景"
              subtitle="重点实景"
              description="如果您希望先形成整体印象，建议优先浏览院落景观、医疗照护与生活配套这三组画面。"
            />

            <div className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-3">
              {galleryData.collections.map((collection) => (
                <div
                  key={collection.title}
                  className="overflow-hidden rounded-[1.7rem] border border-[#e2d8ca] bg-white shadow-[0_18px_50px_rgba(40,40,32,0.08)]"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={collection.image}
                      alt={collection.alt}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-[#1d261f]">{collection.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-[#5f6257]">{collection.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 lg:py-28">
          <div className="page-shell">
            <SectionTitle
              title="精选实景"
              subtitle="真实画面"
              description="这些照片不只是看环境，也能帮您感受这里的日常气息。"
            />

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
                  key={`${image.src}-${index}`}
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
    </>
  );
}
