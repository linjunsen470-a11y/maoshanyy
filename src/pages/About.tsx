import { aboutData } from '@/data/aboutData';
import { HeroSection } from '@/components/HeroSection';
import { SectionTitle } from '@/components/SectionTitle';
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
  return (
    <main>
      {/* Hero */}
      <HeroSection
        title={aboutData.hero.title}
        subtitle={aboutData.hero.subtitle}
        description={aboutData.hero.description}
        backgroundImage={aboutData.hero.image}
        minHeight="60vh"
      />

      {/* Overview */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <SectionTitle
                title={aboutData.overview.title}
                align="left"
                className="mb-6"
              />
              <div className="space-y-4">
                {aboutData.overview.content.map((paragraph, index) => (
                  <p key={index} className="text-[#6B6B6B] leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
            <div className="aspect-[4/3] rounded-2xl overflow-hidden">
              <img
                src={aboutData.overview.image}
                alt={aboutData.overview.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-20 lg:py-28 bg-[#FAF9F6]">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <SectionTitle
            title={aboutData.location.title}
            description={aboutData.location.description}
          />

          <div className="mt-12 lg:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {aboutData.location.methods.map((method, index) => {
              const IconComponent = iconMap[method.icon] || Car;
              return (
                <div
                  key={index}
                  className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 bg-[#E8F0E9] rounded-lg flex items-center justify-center mb-4">
                    <IconComponent className="w-6 h-6 text-[#2D5A45]" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#1A1A1A] mb-2">
                    {method.title}
                  </h3>
                  <p className="text-[#6B6B6B] text-sm">{method.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Maoshan Background */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden">
              <img
                src={aboutData.maoshan.image}
                alt={aboutData.maoshan.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <SectionTitle
                title={aboutData.maoshan.title}
                subtitle={aboutData.maoshan.subtitle}
                align="left"
                className="mb-6"
              />
              <p className="text-[#6B6B6B] leading-relaxed mb-6">
                {aboutData.maoshan.description}
              </p>
              <div className="space-y-4">
                {aboutData.maoshan.features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-[#2D5A45] rounded-full mt-2 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium text-[#1A1A1A]">{feature.title}</h4>
                      <p className="text-sm text-[#6B6B6B]">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-20 lg:py-28 bg-[#FAF9F6]">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <SectionTitle
            title={aboutData.philosophy.title}
            subtitle={aboutData.philosophy.subtitle}
          />

          <div className="mt-12 lg:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {aboutData.philosophy.items.map((item, index) => {
              const IconComponent = iconMap[item.icon] || Heart;
              return (
                <div
                  key={index}
                  className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow text-center"
                >
                  <div className="w-14 h-14 bg-[#E8F0E9] rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-7 h-7 text-[#2D5A45]" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#1A1A1A] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[#6B6B6B] text-sm">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Surroundings */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <SectionTitle
            title={aboutData.surroundings.title}
            description={aboutData.surroundings.description}
          />

          <div className="mt-12 lg:mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {aboutData.surroundings.places.map((place, index) => (
              <div
                key={index}
                className="bg-[#FAF9F6] p-4 rounded-lg text-center hover:bg-[#E8F0E9] transition-colors"
              >
                <h4 className="font-medium text-[#1A1A1A]">{place.name}</h4>
                <p className="text-sm text-[#6B6B6B]">{place.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
