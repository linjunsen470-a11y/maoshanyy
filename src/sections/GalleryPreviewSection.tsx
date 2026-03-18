import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { homeData } from '@/data/homeData';
import { SectionTitle } from '@/components/SectionTitle';
import { Button } from '@/components/ui/button';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export function GalleryPreviewSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-20 lg:py-28">
      <div className="page-shell">
        <SectionTitle
          title={homeData.gallery.title}
          subtitle="园区实拍"
          description="通过实景照片，您会更容易形成对园区环境、居住氛围与家属陪伴场景的直观印象。"
        />

        <div
          ref={ref}
          className={`mt-12 grid grid-cols-2 gap-4 transition-all duration-700 lg:grid-cols-6 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {homeData.gallery.images.map((image, index) => (
            <div
              key={index}
              className={`group relative aspect-square overflow-hidden rounded-[1.5rem] border border-[#e4dacb] shadow-[0_18px_50px_rgba(40,40,32,0.12)] ${
                index === 0 || index === 5 ? 'md:col-span-2 md:row-span-2' : ''
              }`}
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="absolute bottom-0 left-0 right-0 translate-y-3 p-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <p className="text-sm text-white">{image.alt}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Button asChild className="h-12 rounded-full bg-[#244634] px-6 text-white hover:bg-[#1c3729]">
            <Link to="/gallery">
              去看更多实景
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
