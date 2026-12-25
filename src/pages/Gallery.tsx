import { useState, useRef, useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { galleryData } from '@/data/galleryData';
import { pageSEO, buildStructuredData } from '@/data/seoData';
import { HeroSection } from '@/components/HeroSection';
import { SectionTitle } from '@/components/SectionTitle';
import { cn } from '@/lib/utils';
import { SEO } from '@/components/SEO';

export function Gallery() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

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

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const closeLightbox = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    setLightboxIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setLightboxIndex((current) => {
      if (current === null) return null;
      return (current - 1 + filteredImages.length) % filteredImages.length;
    });
  }, [filteredImages.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((current) => {
      if (current === null) return null;
      return (current + 1) % filteredImages.length;
    });
  }, [filteredImages.length]);

  // Fallback for browsers without native <dialog closedby="any"> support (e.g. Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => setLightboxIndex(null);
    dialog.addEventListener('close', handleClose);

    const handleBackdropClick = (event: MouseEvent) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const isInside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!isInside) {
        dialog.close();
      }
    };

    const supportsClosedBy =
      typeof HTMLDialogElement !== 'undefined' &&
      'closedBy' in HTMLDialogElement.prototype;

    if (!supportsClosedBy) {
      dialog.addEventListener('click', handleBackdropClick);
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      if (!supportsClosedBy) {
        dialog.removeEventListener('click', handleBackdropClick);
      }
    };
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        showPrev();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        showNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, showPrev, showNext]);

  const activeImage =
    lightboxIndex !== null ? filteredImages[lightboxIndex] ?? null : null;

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
        />

        <section className="py-16 lg:py-24">
          <div className="page-shell">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <SectionTitle
                subtitle="园区实拍"
                title="按空间分类浏览"
                description="点击任意图片可查看大图，直观了解园林、院落、房间与医疗生活配套。"
              />

              <div
                role="tablist"
                aria-label="实景分类筛选"
                className="flex flex-wrap gap-2"
              >
                {galleryData.categories.map((category) => {
                  const selected = activeCategory === category.id;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => {
                        setActiveCategory(category.id);
                        setLightboxIndex(null);
                      }}
                      className={cn(
                        'min-h-[40px] rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-150',
                        selected
                          ? 'bg-[#244634] text-white'
                          : 'border border-[#e5e1d7] bg-white text-[#586159] hover:border-[#c9c3b6] hover:text-[#1c241e]'
                      )}
                    >
                      {category.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredImages.map((image, index) => (
                <figure key={`${image.category}-${image.src}`}>
                  <button
                    type="button"
                    onClick={() => openLightbox(index)}
                    className="photo-frame group block aspect-[4/3] w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#244634]"
                    aria-label={`查看大图：${image.alt}`}
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  </button>
                  <figcaption className="mt-2.5 text-sm leading-6 text-[#586159]">
                    {image.alt}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <dialog
          ref={dialogRef}
          {...({ closedby: 'any' } as Record<string, string>)}
          aria-label="园区实景大图预览"
          className="lightbox-dialog m-auto max-h-[90vh] w-[min(92vw,60rem)] overflow-visible rounded-2xl border border-white/15 bg-[#16211b] p-0 text-white"
        >
          {activeImage && (
            <div className="relative flex flex-col">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-5">
                <p className="text-xs text-white/85 tabular-nums">
                  {(lightboxIndex ?? 0) + 1} / {filteredImages.length}
                </p>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="关闭大图预览"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-white/90 transition-colors duration-150 hover:bg-white/15 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="relative flex items-center justify-center bg-black/30 p-3 sm:p-5">
                <img
                  src={activeImage.src}
                  alt={activeImage.alt}
                  className="max-h-[68vh] w-auto max-w-full rounded-lg object-contain"
                />

                {filteredImages.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="上一张"
                      className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#0e1913]/80 text-white transition-colors duration-150 hover:bg-[#0e1913]"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="下一张"
                      className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#0e1913]/80 text-white transition-colors duration-150 hover:bg-[#0e1913]"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="border-t border-white/10 px-5 py-3.5">
                <p className="text-sm leading-6 text-white/95">{activeImage.alt}</p>
              </div>
            </div>
          )}
        </dialog>
      </main>
    </>
  );
}
