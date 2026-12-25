import { livingData } from '@/data/livingData';
import { pageSEO, buildStructuredData } from '@/data/seoData';
import { HeroSection } from '@/components/HeroSection';
import { SectionTitle } from '@/components/SectionTitle';
import { SEO } from '@/components/SEO';
import { Check, VolumeX, Wind, Mountain, Heart } from 'lucide-react';

const experienceIcons = [VolumeX, Wind, Mountain, Heart];

export function Living() {
  const seo = pageSEO.living;
  const structuredData = buildStructuredData({
    breadcrumbItems: [
      { name: '首页', url: '/' },
      { name: '居住环境', url: '/living' },
    ],
  });

  return (
    <>
      <SEO
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
        ogImage={seo.ogImage}
        canonical="/living"
        structuredData={structuredData}
      />

      <main>
        <HeroSection
          title={livingData.hero.title}
          subtitle={livingData.hero.subtitle}
          description={livingData.hero.description}
          highlights={livingData.hero.highlights}
          backgroundImage={livingData.hero.image}
        />

        <section className="bg-white py-16 lg:py-24">
          <div className="page-shell">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <div>
                <SectionTitle
                  subtitle={livingData.jianbin.subtitle}
                  title={livingData.jianbin.title}
                  description={livingData.jianbin.description}
                />
                <div className="mt-6 flex flex-wrap gap-2">
                  {livingData.jianbin.features.map((feature) => (
                    <span
                      key={feature}
                      className="rounded-md bg-[#eef3ee] px-3 py-1 text-sm text-[#244634]"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
                <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2.5 border-t border-[#e5e1d7] pt-6 sm:grid-cols-3">
                  {livingData.jianbin.amenities.slice(0, 6).map((amenity) => (
                    <li
                      key={amenity.name}
                      className="flex items-center gap-2 text-sm text-[#586159]"
                    >
                      <Check className="h-4 w-4 shrink-0 text-[#244634]" />
                      <span>{amenity.name}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                {livingData.jianbin.images.map((image, index) => (
                  <div
                    key={image.src}
                    className={`photo-frame ${
                      index === 0 ? 'col-span-2 aspect-[16/10]' : 'aspect-[4/3]'
                    }`}
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-[#e5e1d7] py-16 lg:py-24">
          <div className="page-shell">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <div className="grid grid-cols-2 gap-3.5 lg:order-1">
                {livingData.yixinyuan.images.map((image, index) => (
                  <div
                    key={image.src}
                    className={`photo-frame ${
                      index === 0 ? 'col-span-2 aspect-[16/10]' : 'aspect-[4/3]'
                    }`}
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>

              <div className="lg:order-2">
                <SectionTitle
                  subtitle={livingData.yixinyuan.subtitle}
                  title={livingData.yixinyuan.title}
                  description={livingData.yixinyuan.description}
                />
                <div className="mt-6 flex flex-wrap gap-2">
                  {livingData.yixinyuan.features.map((feature) => (
                    <span
                      key={feature}
                      className="rounded-md border border-[#d6e2d7] bg-[#eef3ee] px-3 py-1 text-sm text-[#244634]"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-[#e5e1d7] bg-white py-16 lg:py-24">
          <div className="page-shell">
            <SectionTitle
              subtitle="居住选择"
              title={livingData.roomTypes.title}
              description={livingData.roomTypes.description}
            />

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 lg:mt-12">
              {livingData.roomTypes.types.map((room) => (
                <article key={room.name} className="clean-card overflow-hidden">
                  <div className="aspect-[4/3] overflow-hidden bg-[#ece9e0]">
                    <img
                      src={room.image}
                      alt={room.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="serif-title text-xl text-[#1c241e]">
                      {room.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-7 text-[#586159]">
                      {room.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {room.features.map((feature) => (
                        <span
                          key={feature}
                          className="rounded-md bg-[#f3f1ea] px-2.5 py-1 text-xs text-[#586159]"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-[#e5e1d7] py-16 lg:py-24">
          <div className="page-shell">
            <SectionTitle
              subtitle="适老细节"
              title={livingData.facilities.title}
              description={livingData.facilities.description}
            />

            <div className="mt-10 grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-5">
              {livingData.facilities.items.map((item) => (
                <div key={item.name} className="clean-card p-4">
                  <h3 className="text-sm font-medium text-[#1c241e]">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-5 text-[#586159]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-[#e5e1d7] bg-white py-16 lg:py-24">
          <div className="page-shell">
            <SectionTitle
              subtitle="日常感受"
              title={livingData.experience.title}
              description={livingData.experience.description}
            />

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
              {livingData.experience.highlights.map((highlight, index) => {
                const IconComponent = experienceIcons[index] || Heart;
                return (
                  <div key={highlight.title} className="clean-card-subtle p-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#eef3ee] text-[#244634]">
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <h3 className="serif-title mt-4 text-lg text-[#1c241e]">
                      {highlight.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-[#586159]">
                      {highlight.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
