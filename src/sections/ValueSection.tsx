import { homeData } from '@/data/homeData';
import { FeatureCard } from '@/components/FeatureCard';
import { SectionTitle } from '@/components/SectionTitle';

export function ValueSection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="page-shell">
        <SectionTitle
          title="宜居环境与安心服务"
          subtitle="四项核心优势"
          description="生态环境、居住舒适度、医疗照护与生活配套，是许多家庭评估晚年生活品质时最为关注的几个方面。"
        />
        
        <div className="mt-12 lg:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {homeData.values.map((value, index) => (
            <FeatureCard
              key={value.id}
              title={value.title}
              description={value.description}
              icon={value.icon}
              image={value.image}
              imageAlt={value.imageAlt}
              delay={index * 100}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
