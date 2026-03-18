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
  type LucideIcon 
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
      {/* Hero */}
      <HeroSection
        title={amenitiesData.hero.title}
        subtitle={amenitiesData.hero.subtitle}
        description={amenitiesData.hero.description}
        highlights={amenitiesData.hero.highlights}
        backgroundImage={amenitiesData.hero.image}
        minHeight="70vh"
      />

      {/* Qingge Academy */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="page-shell">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <SectionTitle
                title={amenitiesData.qinggeAcademy.title}
                subtitle={amenitiesData.qinggeAcademy.subtitle}
                align="left"
                className="mb-6"
              />
              <p className="text-[#6B6B6B] leading-relaxed mb-6">
                {amenitiesData.qinggeAcademy.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {amenitiesData.qinggeAcademy.features.map((feature) => (
                  <span
                    key={feature}
                    className="bg-[#E8F0E9] text-[#2D5A45] px-3 py-1 rounded-full text-sm"
                  >
                    {feature}
                  </span>
                ))}
              </div>
              <div className="grid grid-cols-4 gap-2">
                {amenitiesData.qinggeAcademy.facilities.map((facility) => {
                  const IconComponent = iconMap[facility.icon] || Circle;
                  return (
                    <div key={facility.name} className="text-center p-2">
                      <div className="w-10 h-10 bg-[#FAF9F6] rounded-lg flex items-center justify-center mx-auto mb-1">
                        <IconComponent className="w-5 h-5 text-[#2D5A45]" />
                      </div>
                      <span className="text-xs text-[#6B6B6B]">{facility.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {amenitiesData.qinggeAcademy.images.map((image, index) => (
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

      {/* Yushan Restaurant */}
      <section className="py-20 lg:py-28 bg-[#FAF9F6]">
        <div className="page-shell">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="grid grid-cols-2 gap-4 lg:order-1">
              {amenitiesData.yushanRestaurant.images.map((image, index) => (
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
                title={amenitiesData.yushanRestaurant.title}
                subtitle={amenitiesData.yushanRestaurant.subtitle}
                align="left"
                className="mb-6"
              />
              <p className="text-[#6B6B6B] leading-relaxed mb-6">
                {amenitiesData.yushanRestaurant.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {amenitiesData.yushanRestaurant.features.map((feature) => (
                  <span
                    key={feature}
                    className="bg-white text-[#2D5A45] px-3 py-1 rounded-full text-sm border border-[#2D5A45]"
                  >
                    {feature}
                  </span>
                ))}
              </div>
              <div className="space-y-4">
                {amenitiesData.yushanRestaurant.mealPlans.map((plan) => (
                  <div key={plan.name} className="bg-white p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-[#1A1A1A]">{plan.name}</h4>
                    </div>
                    <p className="text-sm text-[#6B6B6B] mb-2">{plan.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {plan.features.map((feature) => (
                        <span key={feature} className="text-xs bg-[#E8F0E9] text-[#2D5A45] px-2 py-1 rounded">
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

      {/* Entertainment */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="page-shell">
          <SectionTitle
            title={amenitiesData.entertainment.title}
            description={amenitiesData.entertainment.description}
          />

          <div className="mt-12 lg:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {amenitiesData.entertainment.facilities.map((facility, index) => {
              const IconComponent = iconMap[facility.icon] || Circle;
              return (
                <div
                  key={index}
                  className="group bg-[#FAF9F6] rounded-xl overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={facility.image}
                      alt={facility.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <IconComponent className="w-5 h-5 text-[#2D5A45]" />
                      <h3 className="text-lg font-semibold text-[#1A1A1A]">
                        {facility.name}
                      </h3>
                    </div>
                    <p className="text-[#6B6B6B] text-sm">{facility.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Community */}
      <section className="py-20 lg:py-28 bg-[#FAF9F6]">
        <div className="page-shell">
          <SectionTitle
            title={amenitiesData.community.title}
            description={amenitiesData.community.description}
          />

          <div className="mt-12 lg:mt-16 grid grid-cols-2 sm:grid-cols-3 gap-4">
            {amenitiesData.community.activities.map((activity, index) => {
              const IconComponent = iconMap[activity.icon] || Circle;
              return (
                <div
                  key={index}
                  className="bg-white p-6 rounded-xl text-center hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 bg-[#E8F0E9] rounded-full flex items-center justify-center mx-auto mb-3">
                    <IconComponent className="w-6 h-6 text-[#2D5A45]" />
                  </div>
                  <h3 className="font-medium text-[#1A1A1A] mb-1">{activity.title}</h3>
                  <p className="text-sm text-[#6B6B6B]">{activity.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Daily Life */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="page-shell">
          <SectionTitle
            title={amenitiesData.dailyLife.title}
            description={amenitiesData.dailyLife.description}
          />

          <div className="mt-12 lg:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {amenitiesData.dailyLife.scenes.map((scene, index) => (
              <div
                key={index}
                className="group relative aspect-[3/4] rounded-xl overflow-hidden"
              >
                <img
                  src={scene.image}
                  alt={scene.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="bg-[#2D5A45] text-white px-3 py-1 rounded-full text-sm">
                    {scene.time}
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-xl font-semibold text-white mb-1">
                    {scene.title}
                  </h3>
                  <p className="text-white/80 text-sm">{scene.description}</p>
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
