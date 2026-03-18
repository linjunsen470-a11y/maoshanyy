import { livingData } from '@/data/livingData';
import { pageSEO, buildStructuredData } from '@/data/seoData';
import { HeroSection } from '@/components/HeroSection';
import { SectionTitle } from '@/components/SectionTitle';
import { SEO } from '@/components/SEO';
import { Check, VolumeX, Wind, Mountain, Heart } from 'lucide-react';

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
      {/* Hero */}
      <HeroSection
        title={livingData.hero.title}
        subtitle={livingData.hero.subtitle}
        description={livingData.hero.description}
        highlights={livingData.hero.highlights}
        backgroundImage={livingData.hero.image}
        minHeight="70vh"
      />

      {/* Jianbin Building */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="page-shell">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <SectionTitle
                title={livingData.jianbin.title}
                subtitle={livingData.jianbin.subtitle}
                align="left"
                className="mb-6"
              />
              <p className="text-[#6B6B6B] leading-relaxed mb-6">
                {livingData.jianbin.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {livingData.jianbin.features.map((feature) => (
                  <span
                    key={feature}
                    className="bg-[#E8F0E9] text-[#2D5A45] px-3 py-1 rounded-full text-sm"
                  >
                    {feature}
                  </span>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-2">
                {livingData.jianbin.amenities.slice(0, 6).map((amenity) => (
                  <div key={amenity.name} className="flex items-center space-x-1 text-sm text-[#6B6B6B]">
                    <Check className="w-4 h-4 text-[#2D5A45]" />
                    <span>{amenity.name}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {livingData.jianbin.images.map((image, index) => (
                <div
                  key={index}
                  className={`aspect-square rounded-xl overflow-hidden ${
                    index === 0 ? 'col-span-2' : ''
                  }`}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Yixinyuan */}
      <section className="py-20 lg:py-28 bg-[#FAF9F6]">
        <div className="page-shell">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="grid grid-cols-2 gap-4 lg:order-1">
              {livingData.yixinyuan.images.map((image, index) => (
                <div
                  key={index}
                  className={`aspect-square rounded-xl overflow-hidden ${
                    index === 0 ? 'col-span-2' : ''
                  }`}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
            <div className="lg:order-2">
              <SectionTitle
                title={livingData.yixinyuan.title}
                subtitle={livingData.yixinyuan.subtitle}
                align="left"
                className="mb-6"
              />
              <p className="text-[#6B6B6B] leading-relaxed mb-6">
                {livingData.yixinyuan.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {livingData.yixinyuan.features.map((feature) => (
                  <span
                    key={feature}
                    className="bg-white text-[#2D5A45] px-3 py-1 rounded-full text-sm border border-[#2D5A45]"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Room Types */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="page-shell">
          <SectionTitle
            title={livingData.roomTypes.title}
            description={livingData.roomTypes.description}
          />

          <div className="mt-12 lg:mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {livingData.roomTypes.types.map((room) => (
              <div
                key={room.name}
                className="bg-[#FAF9F6] rounded-xl overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={room.image}
                      alt={room.alt}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                </div>
                <div className="p-6">
                  <h3 className="mb-2 text-xl font-semibold text-[#1A1A1A]">
                    {room.name}
                  </h3>
                  <p className="text-[#6B6B6B] text-sm mb-4">{room.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {room.features.map((feature) => (
                      <span
                        key={feature}
                        className="bg-white text-[#6B6B6B] px-2 py-1 rounded text-xs"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-[#FAF9F6]">
        <div className="page-shell">
          <SectionTitle
            title={livingData.impressions.title}
            description={livingData.impressions.description}
          />

          <div className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-3">
            {livingData.impressions.items.map((item) => (
              <div
                key={item.title}
                className="rounded-[1.5rem] border border-[#e3d9cc] bg-white p-6 shadow-[0_16px_44px_rgba(43,40,31,0.06)]"
              >
                <h3 className="serif-title text-2xl text-[#1c261f]">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-[#5f6257]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="page-shell">
          <SectionTitle
            title={livingData.facilities.title}
            description={livingData.facilities.description}
          />

          <div className="mt-12 lg:mt-16 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {livingData.facilities.items.map((item) => (
              <div
                key={item.name}
                className="bg-white p-4 rounded-lg text-center hover:shadow-md transition-shadow"
              >
                <h4 className="font-medium text-[#1A1A1A] mb-1">{item.name}</h4>
                <p className="text-xs text-[#6B6B6B]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="py-20 lg:py-28 bg-[#FAF9F6]">
        <div className="page-shell">
          <SectionTitle
            title={livingData.experience.title}
            description={livingData.experience.description}
          />

          <div className="mt-12 lg:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {livingData.experience.highlights.map((highlight, index) => {
              const icons = [VolumeX, Wind, Mountain, Heart];
              const IconComponent = icons[index];
              return (
                <div
                  key={index}
                  className="bg-[#FAF9F6] p-6 rounded-xl text-center hover:bg-[#E8F0E9] transition-colors"
                >
                  <div className="w-14 h-14 bg-[#2D5A45] rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#1A1A1A] mb-2">
                    {highlight.title}
                  </h3>
                  <p className="text-[#6B6B6B] text-sm">{highlight.description}</p>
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
