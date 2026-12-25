import { homeData } from '@/data/homeData';
import { pageSEO, buildStructuredData } from '@/data/seoData';
import { HeroSection } from '@/components/HeroSection';
import { SEO } from '@/components/SEO';
import {
  ValueSection,
  OverviewSection,
  PreviewSection,
  GalleryPreviewSection,
  ContactSection,
} from '@/sections';

export function Home() {
  const seo = pageSEO.home;
  const structuredData = buildStructuredData();

  return (
    <>
      <SEO
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
        ogImage={seo.ogImage}
        canonical="/"
        structuredData={structuredData}
      />

      <main>
        <HeroSection
          variant="home"
          title={homeData.hero.title}
          subtitle={homeData.hero.subtitle}
          description={homeData.hero.description}
          stats={homeData.hero.stats}
          ctaPrimary={{ label: homeData.hero.ctaPrimary, href: '/contact' }}
          ctaSecondary={{ label: homeData.hero.ctaSecondary, href: '/about' }}
          backgroundImage={homeData.hero.backgroundImage}
        />

        <ValueSection />

        <OverviewSection />

        <section className="py-16 lg:py-24">
          <div className="page-shell space-y-16 lg:space-y-24">
            {homeData.previews.map((preview) => (
              <PreviewSection
                key={preview.id}
                id={preview.id}
                title={preview.title}
                subtitle={preview.subtitle}
                description={preview.description}
                features={preview.features}
                link={preview.link}
                image={preview.image}
                imageAlt={preview.imageAlt}
                reverse={preview.reverse}
              />
            ))}
          </div>
        </section>

        <GalleryPreviewSection />

        <ContactSection />
      </main>
    </>
  );
}
