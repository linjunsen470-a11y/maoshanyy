import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HeroSectionProps {
  title: string;
  subtitle?: string;
  description?: string;
  highlights?: string[];
  stats?: Array<{
    value: string;
    label: string;
  }>;
  ctaPrimary?: {
    label: string;
    href: string;
  };
  ctaSecondary?: {
    label: string;
    href: string;
  };
  backgroundImage: string;
  panelImage?: string;
  panelImageAlt?: string;
  minHeight?: string;
}

export function HeroSection({
  title,
  subtitle,
  description,
  highlights = [],
  stats = [],
  ctaPrimary,
  ctaSecondary,
  backgroundImage,
  panelImage,
  panelImageAlt,
  minHeight = '100vh',
}: HeroSectionProps) {
  const panelItems =
    stats.length > 0
      ? stats
      : highlights.slice(0, 4).map((item) => ({ value: '•', label: item }));

  return (
    <section className="relative flex items-center overflow-hidden" style={{ minHeight }}>
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(18,28,21,0.84)_0%,rgba(18,28,21,0.68)_45%,rgba(18,28,21,0.36)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(201,169,98,0.28),transparent_26%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.14),transparent_30%)]" />
      </div>

      <div className="page-shell relative z-10 py-28 pt-32 lg:py-36 lg:pt-40">
        <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,430px)] xl:gap-16">
          <div className="max-w-3xl">
            {subtitle && (
              <span className="mb-5 inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium tracking-[0.34em] text-white/90 backdrop-blur">
                {subtitle}
              </span>
            )}
            <h1 className="serif-title text-4xl leading-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl [text-shadow:0_14px_34px_rgba(0,0,0,0.18)]">
              {title}
            </h1>
            {description && (
              <p className="mt-6 max-w-2xl text-base leading-8 text-white/80 sm:text-lg">
                {description}
              </p>
            )}

            {highlights.length > 0 && (
              <div className="mt-8 flex flex-wrap gap-3">
                {highlights.map((highlight) => (
                  <span
                    key={highlight}
                    className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-white/90 backdrop-blur-md"
                  >
                    {highlight}
                  </span>
                ))}
              </div>
            )}

            {(ctaPrimary || ctaSecondary) && (
              <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                {ctaPrimary && (
                  <Button
                    asChild
                    size="lg"
                    className="h-12 rounded-full bg-[#d3b06b] px-8 text-[#182118] hover:bg-[#ddb978]"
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
                    className="h-12 rounded-full border-white/30 bg-white/5 px-8 text-white hover:bg-white hover:text-[#1A1A1A]"
                  >
                    <Link to={ctaSecondary.href}>{ctaSecondary.label}</Link>
                  </Button>
                )}
              </div>
            )}

            {stats.length > 0 && (
              <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-white/15 bg-[rgba(255,255,255,0.12)] px-5 py-4 backdrop-blur-md"
                  >
                    <div className="text-2xl font-semibold text-white">{stat.value}</div>
                    <div className="mt-1 text-sm text-white/70">{stat.label}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="hidden lg:block">
            <div className="relative mx-auto max-w-md">
              <div className="absolute -inset-4 rounded-[2rem] bg-white/10 blur-2xl" />
              <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-[rgba(255,252,247,0.12)] shadow-[0_30px_90px_rgba(0,0,0,0.28)] backdrop-blur-md">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={panelImage ?? backgroundImage}
                    alt={panelImageAlt ?? `茅山颐园康养小镇${title}页面主视觉`}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#102016]/90 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="text-xs uppercase tracking-[0.28em] text-white/70">茅山颐园</p>
                    <p className="mt-2 text-lg text-white/95">
                      山居环境、日常起居与休闲活动，于同一园区内有序展开。
                    </p>
                  </div>
                </div>

                {panelItems.length > 0 && (
                  <div className="grid gap-3 p-5 sm:grid-cols-2">
                    {panelItems.slice(0, 4).map((item) => (
                      <div
                        key={`${item.value}-${item.label}`}
                        className="rounded-2xl border border-white/10 bg-[rgba(24,49,38,0.58)] p-4"
                      >
                        <div className="text-xl font-semibold text-white">{item.value}</div>
                        <div className="mt-1 text-sm leading-6 text-white/70">{item.label}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-3 text-white/50 lg:flex">
          <div className="h-px w-14 bg-white/30" />
          <span className="text-xs uppercase tracking-[0.35em]">继续下滑</span>
          <div className="h-px w-14 bg-white/30" />
        </div>
      </div>
    </section>
  );
}
