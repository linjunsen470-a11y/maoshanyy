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
  reverse?: boolean;
}

export function PreviewSection({
  title,
  subtitle,
  description,
  features,
  link,
  image,
  reverse = false,
}: PreviewSectionProps) {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} className="py-20 lg:py-28 bg-[#FAF9F6]">
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        <div
          className={cn(
            'grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center',
            reverse && 'lg:flex-row-reverse'
          )}
        >
          {/* Content */}
          <div
            className={cn(
              'transition-all duration-700',
              reverse ? 'lg:order-2' : 'lg:order-1',
              isVisible ? 'opacity-100 translate-x-0' : `opacity-0 ${reverse ? 'translate-x-8' : '-translate-x-8'}`
            )}
          >
            <span className="text-sm font-medium text-[#2D5A45] tracking-widest uppercase">
              {subtitle}
            </span>
            <h2 className="text-3xl lg:text-4xl font-semibold text-[#1A1A1A] mt-2 mb-4">
              {title}
            </h2>
            <p className="text-[#6B6B6B] leading-relaxed mb-6">
              {description}
            </p>
            
            <ul className="space-y-3 mb-8">
              {features.map((feature) => (
                <li key={feature} className="flex items-center space-x-2">
                  <Check className="w-5 h-5 text-[#2D5A45] flex-shrink-0" />
                  <span className="text-[#1A1A1A]">{feature}</span>
                </li>
              ))}
            </ul>
            
            <Button asChild className="bg-[#2D5A45] hover:bg-[#234a38] text-white">
              <Link to={link}>
                了解更多
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </div>

          {/* Image */}
          <div
            className={cn(
              'transition-all duration-700 delay-200',
              reverse ? 'lg:order-1' : 'lg:order-2',
              isVisible ? 'opacity-100 translate-x-0' : `opacity-0 ${reverse ? '-translate-x-8' : 'translate-x-8'}`
            )}
          >
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
              <img
                src={image}
                alt={title}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
