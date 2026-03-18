import { homeData } from '@/data/homeData';
import { HeroSection } from '@/components/HeroSection';
import {
  ValueSection,
  OverviewSection,
  PreviewSection,
  GalleryPreviewSection,
  ContactSection,
} from '@/sections';

export function Home() {
  return (
    <main>
      {/* Hero */}
      <HeroSection
        title={homeData.hero.title}
        subtitle={homeData.hero.subtitle}
        description={homeData.hero.description}
        highlights={homeData.hero.highlights}
        stats={homeData.hero.stats}
        ctaPrimary={{ label: homeData.hero.ctaPrimary, href: '/about' }}
        ctaSecondary={{ label: homeData.hero.ctaSecondary, href: '/contact' }}
        backgroundImage={homeData.hero.backgroundImage}
        panelImage={homeData.hero.panelImage}
      />

      {/* Values */}
      <ValueSection />

      {/* Overview */}
      <OverviewSection />

      {/* Previews */}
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
          reverse={preview.reverse}
        />
      ))}

      {/* Gallery Preview */}
      <GalleryPreviewSection />

      {/* Contact */}
      <ContactSection />
    </main>
  );
}
