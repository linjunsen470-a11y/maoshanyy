import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HeroSectionProps {
  title: string;
  subtitle?: string;
  description?: string;
  ctaPrimary?: {
    label: string;
    href: string;
  };
  ctaSecondary?: {
    label: string;
    href: string;
  };
  backgroundImage: string;
  minHeight?: string;
}

export function HeroSection({
  title,
  subtitle,
  description,
  ctaPrimary,
  ctaSecondary,
  backgroundImage,
  minHeight = '100vh',
}: HeroSectionProps) {
  return (
    <section
      className="relative flex items-center justify-center overflow-hidden"
      style={{ minHeight }}
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-32 lg:py-40">
        <div className="max-w-4xl mx-auto text-center">
          {subtitle && (
            <span className="inline-block text-white/80 text-sm lg:text-base font-medium tracking-widest uppercase mb-4">
              {subtitle}
            </span>
          )}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-semibold text-white mb-6 leading-tight">
            {title}
          </h1>
          {description && (
            <p className="text-lg lg:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              {description}
            </p>
          )}
          {(ctaPrimary || ctaSecondary) && (
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              {ctaPrimary && (
                <Button
                  asChild
                  size="lg"
                  className="bg-[#2D5A45] hover:bg-[#234a38] text-white px-8"
                >
                  <Link to={ctaPrimary.href}>
                    {ctaPrimary.label}
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
              )}
              {ctaSecondary && (
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-[#1A1A1A] px-8"
                >
                  <Link to={ctaSecondary.href}>{ctaSecondary.label}</Link>
                </Button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-white/50 rounded-full" />
        </div>
      </div>
    </section>
  );
}
