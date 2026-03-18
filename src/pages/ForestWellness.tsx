import { forestData } from '@/data/forestData';
import { pageSEO, buildStructuredData } from '@/data/seoData';
import { HeroSection } from '@/components/HeroSection';
import { SectionTitle } from '@/components/SectionTitle';
import { SEO } from '@/components/SEO';
import { Wind, Sprout, Clock, TreePine } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  Wind,
  Air: Wind,
  Sprout,
  Clock,
};

export function ForestWellness() {
  const seo = pageSEO.forestWellness;
  const structuredData = buildStructuredData({
    breadcrumbItems: [
      { name: '首页', url: '/' },
      { name: '森林康养', url: '/forest-wellness' },
    ],
  });

  return (
    <>
      <SEO
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
        ogImage={seo.ogImage}
        canonical="/forest-wellness"
        structuredData={structuredData}
      />

      <main>
        <HeroSection
          title={forestData.hero.title}
          subtitle={forestData.hero.subtitle}
          description={forestData.hero.description}
          highlights={forestData.hero.highlights}
          backgroundImage={forestData.hero.image}
          minHeight="70vh"
        />

        <section className="py-20 lg:py-28 bg-white">
          <div className="page-shell">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div>
                <SectionTitle
                  title={forestData.environment.title}
                  align="left"
                  className="mb-6"
                />
                <p className="text-[#6B6B6B] leading-relaxed mb-8">
                  {forestData.environment.description}
                </p>
                <div className="grid grid-cols-3 gap-4">
                  {forestData.environment.features.map((feature) => (
                    <div key={feature.label} className="bg-[#E8F0E9] p-4 rounded-lg text-center">
                      <div className="text-2xl font-bold text-[#2D5A45]">
                        {feature.value}
                        <span className="text-sm">{feature.unit}</span>
                      </div>
                      <div className="text-xs text-[#6B6B6B]">{feature.label}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                <img
                  src={forestData.environment.image}
                  alt={forestData.environment.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 lg:py-28 bg-[#FAF9F6]">
          <div className="page-shell">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden lg:order-1">
                <img
                  src={forestData.airQuality.image}
                  alt={forestData.airQuality.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:order-2">
                <SectionTitle
                  title={forestData.airQuality.title}
                  subtitle={forestData.airQuality.subtitle}
                  align="left"
                  className="mb-6"
                />
                <p className="text-[#6B6B6B] leading-relaxed mb-8">
                  {forestData.airQuality.description}
                </p>
                <div className="space-y-4">
                  {forestData.airQuality.stats.map((stat) => (
                    <div key={stat.label} className="flex items-center justify-between bg-white p-4 rounded-lg">
                      <span className="text-[#1A1A1A]">{stat.label}</span>
                      <span className="text-2xl font-bold text-[#2D5A45]">
                        {stat.value}
                        <span className="text-sm">{stat.unit}</span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 lg:py-28 bg-white">
          <div className="page-shell">
            <SectionTitle
              title={forestData.healing.title}
              description={forestData.healing.description}
            />

            <div className="mt-12 lg:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {forestData.healing.benefits.map((benefit, index) => {
                const IconComponent = iconMap[benefit.icon] || TreePine;
                return (
                  <div
                    key={index}
                    className="bg-[#FAF9F6] p-6 rounded-xl hover:bg-[#E8F0E9] transition-colors"
                  >
                    <div className="w-12 h-12 bg-[#2D5A45] rounded-lg flex items-center justify-center mb-4">
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-[#1A1A1A] mb-2">
                      {benefit.title}
                    </h3>
                    <p className="text-[#6B6B6B] text-sm">{benefit.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-20 lg:py-28 bg-[#FAF9F6]">
          <div className="page-shell">
            <SectionTitle
              title={forestData.activities.title}
              description={forestData.activities.description}
            />

            <div className="mt-12 lg:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {forestData.activities.items.map((activity, index) => (
                <div
                  key={index}
                  className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={activity.image}
                      alt={activity.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-[#1A1A1A] mb-1">
                      {activity.title}
                    </h3>
                    <p className="text-[#6B6B6B] text-sm">{activity.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 lg:py-28 bg-white">
          <div className="page-shell">
            <SectionTitle
              title={forestData.rhythm.title}
              description={forestData.rhythm.description}
            />

            <div className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-3">
              {forestData.rhythm.items.map((item) => (
                <div
                  key={item.title}
                  className="overflow-hidden rounded-[1.6rem] border border-[#e2d8ca] bg-[#FAF9F6] shadow-[0_16px_42px_rgba(43,40,31,0.06)]"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-[#1A1A1A]">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-[#5f6257]">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 lg:py-28 bg-[#FAF9F6]">
          <div className="page-shell">
            <SectionTitle
              title={forestData.seasons.title}
              description={forestData.seasons.description}
            />

            <div className="mt-12 lg:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {forestData.seasons.items.map((season, index) => (
                <div
                  key={index}
                  className="group relative aspect-[3/4] rounded-xl overflow-hidden"
                >
                  <img
                    src={season.image}
                    alt={season.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <span className="text-4xl font-bold text-white/30 absolute top-4 right-4">
                      {season.season}
                    </span>
                    <h3 className="text-xl font-semibold text-white mb-1">
                      {season.title}
                    </h3>
                    <p className="text-white/80 text-sm">{season.description}</p>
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
