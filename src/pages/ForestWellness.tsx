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
        />

        <section className="bg-white py-16 lg:py-24">
          <div className="page-shell">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <div>
                <SectionTitle
                  subtitle={forestData.airQuality.subtitle}
                  title={forestData.environment.title}
                  description={`${forestData.environment.description} ${forestData.airQuality.description}`}
                />
                <dl className="mt-8 grid grid-cols-[1fr_1fr_auto] gap-2 border-t border-[#e5e1d7] pt-6">
                  {forestData.environment.features.map((feature) => (
                    <div key={feature.label}>
                      <dt className="text-sm text-[#586159] sm:text-base">
                        {feature.label}
                      </dt>
                      <dd className="mt-1 text-lg font-semibold text-[#244634] tabular-nums sm:text-2xl">
                        {feature.value}
                        <span className="block text-sm sm:ml-0.5 sm:inline font-normal sm:text-base">
                          {feature.unit}
                        </span>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="photo-frame aspect-[4/3]">
                <img
                  src={forestData.environment.image}
                  alt={forestData.environment.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-[#e5e1d7] py-16 lg:py-24">
          <div className="page-shell">
            <SectionTitle
              subtitle="康养益处"
              title={forestData.healing.title}
              description={forestData.healing.description}
            />

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
              {forestData.healing.benefits.map((benefit) => {
                const IconComponent = iconMap[benefit.icon] || TreePine;
                return (
                  <div key={benefit.title} className="clean-card p-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#eef3ee] text-[#244634]">
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <h3 className="serif-title mt-4 text-lg text-[#1c241e]">
                      {benefit.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-[#586159]">
                      {benefit.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="border-t border-[#e5e1d7] bg-white py-16 lg:py-24">
          <div className="page-shell">
            <SectionTitle
              subtitle="日常节奏"
              title={forestData.activities.title}
              description={forestData.activities.description}
            />

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
              {forestData.activities.items.map((activity) => (
                <article key={activity.title} className="clean-card overflow-hidden">
                  <div className="aspect-[4/3] overflow-hidden bg-[#ece9e0]">
                    <img
                      src={activity.image}
                      alt={activity.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="serif-title text-lg text-[#1c241e]">
                      {activity.title}
                    </h3>
                    <p className="mt-2 text-base leading-7 text-[#586159]">
                      {activity.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-[#e5e1d7] py-16 lg:py-24">
          <div className="page-shell">
            <SectionTitle
              subtitle="时序山居"
              title={forestData.seasons.title}
              description={forestData.seasons.description}
            />

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
              {forestData.seasons.items.map((season) => (
                <article
                  key={season.season}
                  className="clean-card overflow-hidden"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#ece9e0]">
                    <img
                      src={season.image}
                      alt={season.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <span className="inline-block rounded-md bg-[#eef3ee] px-2.5 py-0.5 text-sm font-medium text-[#244634]">
                      {season.season}
                    </span>
                    <h3 className="serif-title mt-2.5 text-lg text-[#1c241e]">
                      {season.title}
                    </h3>
                    <p className="mt-1.5 text-base leading-7 text-[#586159]">
                      {season.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
