import { aboutData } from '@/data/aboutData';
import { pageSEO, buildStructuredData } from '@/data/seoData';
import { HeroSection } from '@/components/HeroSection';
import { SectionTitle } from '@/components/SectionTitle';
import { SEO } from '@/components/SEO';
import { Bus, Train, Car, TrainFront, Leaf, User, Smile, Heart } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  Bus,
  Train,
  Car,
  Subway: TrainFront,
  Leaf,
  User,
  Smile,
  Heart,
};

export function About() {
  const seo = pageSEO.about;
  const structuredData = buildStructuredData({
    breadcrumbItems: [
      { name: '首页', url: '/' },
      { name: '园区概览', url: '/about' },
    ],
  });

  return (
    <>
      <SEO
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
        ogImage={seo.ogImage}
        canonical="/about"
        structuredData={structuredData}
      />

      <main>
        <HeroSection
          title={aboutData.hero.title}
          subtitle={aboutData.hero.subtitle}
          description={aboutData.hero.description}
          highlights={aboutData.hero.highlights}
          backgroundImage={aboutData.hero.image}
        />

        <section className="bg-white py-16 lg:py-24">
          <div className="page-shell">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <div>
                <SectionTitle
                  subtitle="整体布局"
                  title={aboutData.overview.title}
                />
                <div className="mt-6 space-y-4 text-[15px] leading-8 text-[#586159] sm:text-base">
                  {aboutData.overview.content.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </div>
              <div className="photo-frame aspect-[4/3]">
                <img
                  src={aboutData.overview.image}
                  alt={aboutData.overview.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <dl className="mt-14 grid grid-cols-2 gap-5 border-t border-[#e5e1d7] pt-12 lg:grid-cols-4 lg:gap-8">
              {aboutData.facts.items.map((item) => (
                <div key={item.label}>
                  <dd className="text-2xl font-semibold text-[#244634] tabular-nums sm:text-3xl">
                    {item.value}
                  </dd>
                  <dt className="mt-1.5 text-sm font-medium text-[#1c241e]">
                    {item.label}
                  </dt>
                  <p className="mt-1.5 text-sm leading-6 text-[#586159]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="border-t border-[#e5e1d7] py-16 lg:py-24">
          <div className="page-shell">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <div className="photo-frame aspect-[4/3]">
                <img
                  src={aboutData.maoshan.image}
                  alt={aboutData.maoshan.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <SectionTitle
                  subtitle={aboutData.maoshan.subtitle}
                  title={aboutData.maoshan.title}
                  description={aboutData.maoshan.description}
                />
                <dl className="mt-8 space-y-5 border-t border-[#e5e1d7] pt-6">
                  {aboutData.maoshan.features.map((feature) => (
                    <div key={feature.title}>
                      <dt className="text-base font-medium text-[#1c241e]">
                        {feature.title}
                      </dt>
                      <dd className="mt-1 text-sm leading-7 text-[#586159]">
                        {feature.description}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-[#e5e1d7] bg-white py-16 lg:py-24">
          <div className="page-shell">
            <SectionTitle
              subtitle={aboutData.philosophy.subtitle}
              title={aboutData.philosophy.title}
            />

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
              {aboutData.philosophy.items.map((item) => {
                const IconComponent = iconMap[item.icon] || Heart;
                return (
                  <div key={item.title} className="clean-card-subtle p-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#eef3ee] text-[#244634]">
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <h3 className="serif-title mt-4 text-lg text-[#1c241e]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-[#586159]">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="border-t border-[#e5e1d7] py-16 lg:py-24">
          <div className="page-shell">
            <SectionTitle
              subtitle="到访出行"
              title={aboutData.location.title}
              description={aboutData.location.description}
            />

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
              {aboutData.location.methods.map((method) => {
                const IconComponent = iconMap[method.icon] || Car;
                return (
                  <div key={method.title} className="clean-card p-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#eef3ee] text-[#244634]">
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-[#1c241e]">
                      {method.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#586159]">
                      {method.description}
                    </p>
                    {'detail' in method && method.detail ? (
                      <p className="mt-1.5 text-sm leading-6 text-[#767f77]">
                        {method.detail}
                      </p>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="border-t border-[#e5e1d7] bg-white py-16 lg:py-24">
          <div className="page-shell">
            <SectionTitle
              subtitle="周边与背景"
              title={aboutData.surroundings.title}
              description={aboutData.surroundings.description}
            />

            <div className="mt-10 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
              {aboutData.surroundings.places.map((place) => (
                <div key={place.name} className="clean-card-subtle p-4">
                  <h3 className="text-sm font-medium text-[#1c241e]">
                    {place.name}
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-[#586159]">
                    {place.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-12 rounded-2xl border border-[#d6e2d7] bg-[#eef3ee] p-6 sm:p-8">
              <h3 className="serif-title text-xl text-[#1c241e]">
                {aboutData.honors.title}
              </h3>
              <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {aboutData.honors.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-[#d6e2d7] bg-white/80 px-4 py-3 text-sm text-[#1c241e]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
