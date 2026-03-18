import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { cn } from '@/lib/utils';

interface PreviewSectionProps {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  link: string;
  image: string;
  imageAlt?: string;
  reverse?: boolean;
}

export function PreviewSection({
  title,
  subtitle,
  description,
  features,
  link,
  image,
  imageAlt,
  reverse = false,
}: PreviewSectionProps) {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} className="py-20 lg:py-28">
      <div className="page-shell">
        <div className="grid grid-cols-1 items-center gap-10 rounded-[2rem] border border-[#ddd4c6] bg-[rgba(255,251,245,0.78)] p-6 shadow-[0_20px_70px_rgba(40,40,32,0.1)] backdrop-blur-sm lg:grid-cols-2 lg:gap-16 lg:p-10">
          <div
            className={cn(
              'transition-all duration-700',
              reverse ? 'lg:order-2' : 'lg:order-1',
              isVisible ? 'opacity-100 translate-x-0' : `opacity-0 ${reverse ? 'translate-x-8' : '-translate-x-8'}`
            )}
          >
            <span className="inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.34em] text-[#7a6442]">
              <span className="h-px w-10 bg-[#c9a962]" />
              {subtitle}
            </span>
            <h2 className="serif-title mt-4 text-3xl text-[#1a231b] lg:text-5xl">{title}</h2>
            <p className="mt-5 mb-6 leading-8 text-[#5f6257]">{description}</p>

            <ul className="mb-8 grid gap-3 sm:grid-cols-2">
              {features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-center gap-3 rounded-2xl border border-[#e6ddcf] bg-[rgba(251,248,242,0.92)] px-4 py-3"
                >
                  <Check className="h-5 w-5 flex-shrink-0 text-[#2D5A45]" />
                  <span className="text-[#1A1A1A]">{feature}</span>
                </li>
              ))}
            </ul>

            <Button asChild className="h-12 rounded-full bg-[#244634] px-6 text-white hover:bg-[#1c3729]">
              <Link to={link}>
                了解详情
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div
            className={cn(
              'transition-all duration-700 delay-200',
              reverse ? 'lg:order-1' : 'lg:order-2',
              isVisible ? 'opacity-100 translate-x-0' : `opacity-0 ${reverse ? '-translate-x-8' : 'translate-x-8'}`
            )}
          >
            <div className="image-shell aspect-[4/3]">
              <img
                src={image}
                alt={imageAlt ?? `茅山颐园康养小镇${title}展示图片`}
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
