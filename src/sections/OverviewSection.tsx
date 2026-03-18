import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { homeData } from '@/data/homeData';
import { SectionTitle } from '@/components/SectionTitle';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Button } from '@/components/ui/button';

export function OverviewSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-20 lg:py-28">
      <div className="page-shell">
        <div className="section-wash rounded-[2rem] border border-[rgba(216,205,187,0.68)] p-6 shadow-[0_28px_80px_rgba(47,43,34,0.08)] lg:p-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div
              ref={ref}
              className={`relative transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
              }`}
            >
              <div className="image-shell aspect-[4/3]">
                <img
                  src={homeData.overview.image}
                  alt="项目概览"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="absolute inset-x-6 bottom-6 hidden grid-cols-3 gap-3 lg:grid">
                {homeData.overview.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-white/50 bg-[rgba(255,251,245,0.84)] p-4 text-center shadow-lg backdrop-blur"
                  >
                    <div className="text-xl font-semibold text-[#21402f]">
                      {stat.value}
                      <span className="text-sm">{stat.unit}</span>
                    </div>
                    <div className="mt-1 text-xs text-[#66685f]">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="surface-card rounded-[2rem] p-7 lg:p-8">
              <SectionTitle
                title={homeData.overview.title}
                subtitle="Project Overview"
                align="left"
                className="mb-6"
              />
              <p className="mb-8 leading-8 text-[#5f6257]">{homeData.overview.description}</p>

              <div className="mb-8 grid grid-cols-3 gap-3 lg:hidden">
                {homeData.overview.stats.map((stat) => (
                  <div key={stat.label} className="rounded-2xl bg-white p-4 text-center shadow-sm">
                    <div className="text-xl font-semibold text-[#21402f]">
                      {stat.value}
                      <span className="text-xs">{stat.unit}</span>
                    </div>
                    <div className="text-xs text-[#6B6B6B]">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="rounded-[1.5rem] border border-[#d8cfbf] bg-[rgba(247,241,230,0.92)] p-5 text-sm leading-7 text-[#5f6257]">
                园区兼具自然环境、文化底蕴与生活配套，让短住体验、长期居住与医养生活可以在同一处空间连续发生。
              </div>

              <Button
                asChild
                className="mt-8 h-12 rounded-full bg-[#244634] px-6 text-white hover:bg-[#1d382b]"
              >
                <Link to="/about">
                  了解详情
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
