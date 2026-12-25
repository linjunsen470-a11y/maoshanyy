import { homeData } from '@/data/homeData';
import { FeatureCard } from '@/components/FeatureCard';
import { SectionTitle } from '@/components/SectionTitle';

export function ValueSection() {
  return (
    <section className="py-16 lg:py-24">
      <div className="page-shell">
        <SectionTitle
          subtitle="四个关注维度"
          title="自然、居所、医疗与日常，皆在一园之中"
          description="生态环境、居住舒适度、医疗照护与生活配套，是家庭评估长期养老居住最核心的四个方面。"
        />

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-6">
          {homeData.values.map((value) => (
            <FeatureCard
              key={value.id}
              title={value.title}
              description={value.description}
              image={value.image}
              imageAlt={value.imageAlt}
              href={value.href}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
