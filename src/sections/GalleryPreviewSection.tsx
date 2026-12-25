import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { homeData } from '@/data/homeData';
import { SectionTitle } from '@/components/SectionTitle';

export function GalleryPreviewSection() {
  return (
    <section className="border-t border-[#e5e1d7] bg-white py-16 lg:py-24">
      <div className="page-shell">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionTitle
            subtitle={homeData.gallery.subtitle}
            title={homeData.gallery.title}
            description={homeData.gallery.description}
          />
          <Link
            to="/gallery"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 text-sm font-medium text-[#244634] transition-colors duration-150 hover:text-[#1b3628]"
          >
            <span>查看全部实景</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-5">
          {homeData.gallery.images.map((image) => (
            <figure key={image.src} className="group">
              <div className="photo-frame aspect-[4/3]">
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="mt-2.5 text-base text-[#586159]">
                {image.alt}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
