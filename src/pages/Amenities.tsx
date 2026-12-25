import { amenitiesData } from '@/data/amenitiesData';
import { pageSEO, buildStructuredData } from '@/data/seoData';
import { HeroSection } from '@/components/HeroSection';
import { SectionTitle } from '@/components/SectionTitle';
import { SEO } from '@/components/SEO';
import {
  Coffee,
  Waves,
  Paintbrush,
  LayoutGrid,
  Film,
  Circle,
  Feather,
  CircleDot,
  Scissors,
  Mic,
  Music,
  BookOpen,
  Users,
  Mountain,
  Dumbbell,
  PersonStanding,
  Heart,
  type LucideIcon,
} from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  Coffee,
  Waves,
  Paintbrush,
  LayoutGrid,
  Film,
  Circle,
  Feather,
  CircleDot,
  Scissors,
  Mic,
  Music,
  BookOpen,
  Users,
  Mountain,
  Dumbbell,
  PersonStanding,
  Heart,
};

export function Amenities() {
  const seo = pageSEO.amenities;
  const structuredData = buildStructuredData({
    breadcrumbItems: [
      { name: '首页', url: '/' },
      { name: '生活配套', url: '/amenities' },
    ],
  });

  return (
    <>
      <SEO
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
        ogImage={seo.ogImage}
        canonical="/amenities"
        structuredData={structuredData}
      />

      <main>
        <HeroSection
          title={amenitiesData.hero.title}
          subtitle={amenitiesData.hero.subtitle}
          description={amenitiesData.hero.description}
          highlights={amenitiesData.hero.highlights}
          backgroundImage={amenitiesData.hero.image}
          imagePosition="center 78%"
        />

        <section className="bg-white py-16 lg:py-24">
          <div className="page-shell">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <div>
                <SectionTitle
                  subtitle={amenitiesData.qinggeAcademy.subtitle}
                  title={amenitiesData.qinggeAcademy.title}
                  description={amenitiesData.qinggeAcademy.description}
                />

                <div className="mt-5 flex flex-wrap gap-2">
                  {amenitiesData.qinggeAcademy.features.map((feature) => (
                    <span
                      key={feature}
                      className="rounded-md bg-[#eef3ee] px-3 py-1 text-sm text-[#244634]"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                <div className="mt-7 grid grid-cols-3 gap-2.5 border-t border-[#e5e1d7] pt-6 sm:grid-cols-4">
                  {amenitiesData.qinggeAcademy.facilities.map((facility) => {
                    const IconComponent = iconMap[facility.icon] || Circle;
                    return (
                      <div
                        key={facility.name}
                        className="flex items-center gap-2 rounded-lg bg-[#faf9f5] px-3 py-2 text-sm text-[#1c241e] sm:text-base"
                      >
                        <IconComponent className="h-4 w-4 shrink-0 text-[#244634]" />
                        <span className="truncate">{facility.name}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                {amenitiesData.qinggeAcademy.images.map((image, index) => (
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
                {amenitiesData.yushanRestaurant.images.map((image, index) => (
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
                  subtitle={amenitiesData.yushanRestaurant.subtitle}
                  title={amenitiesData.yushanRestaurant.title}
                  description={amenitiesData.yushanRestaurant.description}
                />

                <div className="mt-5 flex flex-wrap gap-2">
                  {amenitiesData.yushanRestaurant.features.map((feature) => (
                    <span
                      key={feature}
                      className="rounded-md bg-[#eef3ee] px-3 py-1 text-sm text-[#244634]"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                <div className="mt-7 space-y-3.5">
                  {amenitiesData.yushanRestaurant.mealPlans.map((plan) => (
                    <div key={plan.name} className="clean-card p-5">
                      <h3 className="text-base font-semibold text-[#1c241e]">
                        {plan.name}
                      </h3>
                      <p className="mt-1.5 text-base leading-7 text-[#586159]">
                        {plan.description}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {plan.features.map((feature) => (
                          <span
                            key={feature}
                            className="rounded-md bg-[#f3f1ea] px-2.5 py-0.5 text-sm text-[#586159]"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-[#e5e1d7] bg-white py-16 lg:py-24">
          <div className="page-shell">
            <SectionTitle
              subtitle="休闲文娱"
              title={amenitiesData.entertainment.title}
              description={amenitiesData.entertainment.description}
            />

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
              {amenitiesData.entertainment.facilities.map((facility) => {
                const IconComponent = iconMap[facility.icon] || Circle;
                return (
                  <article key={facility.name} className="clean-card overflow-hidden">
                    <div className="aspect-[4/3] overflow-hidden bg-[#ece9e0]">
                      <img
                        src={facility.image}
                        alt={facility.alt}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="p-5">
                      <div className="flex items-center gap-2">
                        <IconComponent className="h-4 w-4 shrink-0 text-[#244634]" />
                        <h3 className="serif-title text-lg text-[#1c241e]">
                          {facility.name}
                        </h3>
                      </div>
                      <p className="mt-2 text-base leading-7 text-[#586159]">
                        {facility.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="border-t border-[#e5e1d7] py-16 lg:py-24">
          <div className="page-shell">
            <SectionTitle
              subtitle="邻里交流"
              title={amenitiesData.community.title}
              description={amenitiesData.community.description}
            />

            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {amenitiesData.community.activities.map((activity) => {
                const IconComponent = iconMap[activity.icon] || Circle;
                return (
                  <div key={activity.title} className="clean-card p-5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#eef3ee] text-[#244634]">
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <h3 className="mt-3.5 text-base font-semibold text-[#1c241e]">
                      {activity.title}
                    </h3>
                    <p className="mt-1.5 text-base leading-7 text-[#586159]">
                      {activity.description}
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
              subtitle="一日节律"
              title={amenitiesData.dailyLife.title}
              description={amenitiesData.dailyLife.description}
            />

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
              {amenitiesData.dailyLife.scenes.map((scene) => (
                <article
                  key={scene.title}
                  className="clean-card-subtle overflow-hidden"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#ece9e0]">
                    <img
                      src={scene.image}
                      alt={scene.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <span className="inline-block rounded-md bg-[#eef3ee] px-2.5 py-0.5 text-sm font-medium text-[#244634]">
                      {scene.time}
                    </span>
                    <h3 className="serif-title mt-2.5 text-lg text-[#1c241e]">
                      {scene.title}
                    </h3>
                    <p className="mt-1.5 text-base leading-7 text-[#586159]">
                      {scene.description}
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
