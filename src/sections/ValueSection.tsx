import { homeData } from '@/data/homeData';
import { FeatureCard } from '@/components/FeatureCard';
import { SectionTitle } from '@/components/SectionTitle';

export function ValueSection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="page-shell">
        <SectionTitle
          title="核心价值"
          subtitle="Core Value"
          description="以山居自然为底色，把森林康养、适老居住、医养支持与慢生活方式织进同一处社区里。"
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
