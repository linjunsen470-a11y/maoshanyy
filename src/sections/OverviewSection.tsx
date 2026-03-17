import { homeData } from '@/data/homeData';
import { SectionTitle } from '@/components/SectionTitle';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export function OverviewSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div
            ref={ref}
            className={`relative transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <div className="aspect-[4/3] rounded-2xl overflow-hidden">
              <img
                src={homeData.overview.image}
                alt="项目概览"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Stats Overlay */}
            <div className="absolute -bottom-6 -right-6 bg-[#2D5A45] text-white p-6 rounded-xl shadow-lg hidden lg:block">
              <div className="grid grid-cols-3 gap-6">
                {homeData.overview.stats.map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="text-2xl font-bold">
                      {stat.value}
                      <span className="text-sm">{stat.unit}</span>
                    </div>
                    <div className="text-xs text-white/80">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <SectionTitle
              title={homeData.overview.title}
              align="left"
              className="mb-6"
            />
            <p className="text-[#6B6B6B] leading-relaxed mb-6">
              {homeData.overview.description}
            </p>
            
            {/* Mobile Stats */}
            <div className="grid grid-cols-3 gap-4 mb-8 lg:hidden">
              {homeData.overview.stats.map((stat) => (
                <div key={stat.label} className="bg-[#E8F0E9] p-4 rounded-lg text-center">
                  <div className="text-xl font-bold text-[#2D5A45]">
                    {stat.value}
                    <span className="text-xs">{stat.unit}</span>
                  </div>
                  <div className="text-xs text-[#6B6B6B]">{stat.label}</div>
                </div>
              ))}
            </div>
            
            <Button asChild className="bg-[#2D5A45] hover:bg-[#234a38] text-white">
              <Link to="/about">
                了解详情
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
