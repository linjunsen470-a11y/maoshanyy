import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { homeData } from '@/data/homeData';
import { SectionTitle } from '@/components/SectionTitle';

export function OverviewSection() {
  const { overview } = homeData;

  return (
    <section className="border-y border-[#e5e1d7] bg-white py-16 lg:py-24">
      <div className="page-shell">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <SectionTitle
              subtitle={overview.subtitle}
              title={overview.title}
              description={overview.description}
            />

            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-[#e5e1d7] pt-8">
              {overview.metrics.map((metric) => (
                <div key={metric.label}>
                  <dd className="text-2xl font-semibold text-[#244634] tabular-nums sm:text-3xl">
                    {metric.value}
                  </dd>
                  <dt className="mt-1 text-sm font-medium text-[#1c241e]">
                    {metric.label}
                  </dt>
                  <p className="mt-1 text-xs leading-6 text-[#586159] sm:text-sm">
                    {metric.detail}
                  </p>
                </div>
              ))}
            </dl>

            <div className="mt-8">
              <Link
                to="/about"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#d6d1c6] bg-[#faf9f5] px-5 py-2.5 text-sm font-medium text-[#1c241e] transition-colors duration-150 hover:border-[#244634] hover:text-[#244634]"
              >
                <span>查看完整园区概览</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="photo-frame aspect-[4/3]">
            <img
              src={overview.image}
              alt={overview.imageAlt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
