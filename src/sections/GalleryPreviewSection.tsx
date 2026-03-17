import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { homeData } from '@/data/homeData';
import { SectionTitle } from '@/components/SectionTitle';
import { Button } from '@/components/ui/button';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export function GalleryPreviewSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        <SectionTitle
          title={homeData.gallery.title}
          description="用镜头记录茅山颐园的每一处美好"
        />

        <div
          ref={ref}
          className={`mt-12 lg:mt-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {homeData.gallery.images.map((image, index) => (
            <div
              key={index}
              className={`aspect-square rounded-xl overflow-hidden ${
                index === 0 || index === 5 ? 'md:col-span-2 md:row-span-2' : ''
              }`}
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Button asChild className="bg-[#2D5A45] hover:bg-[#234a38] text-white">
            <Link to="/gallery">
              查看全部实景
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
