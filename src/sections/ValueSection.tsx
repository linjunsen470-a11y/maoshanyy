import { homeData } from '@/data/homeData';
import { FeatureCard } from '@/components/FeatureCard';
import { SectionTitle } from '@/components/SectionTitle';

export function ValueSection() {
  return (
    <section className="py-20 lg:py-28 bg-[#FAF9F6]">
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        <SectionTitle
          title="核心价值"
          description="茅山颐园，以森林康养为核心，打造高品质医养社区"
        />
        
        <div className="mt-12 lg:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {homeData.values.map((value, index) => (
            <FeatureCard
              key={value.id}
              title={value.title}
              description={value.description}
              icon={value.icon}
              image={value.image}
              delay={index * 100}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
