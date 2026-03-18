import { homeData } from '@/data/homeData';
import { HeroSection } from '@/components/HeroSection';
import { SectionTitle } from '@/components/SectionTitle';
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

      <section className="py-20 lg:py-28">
        <div className="page-shell">
          <div className="grid gap-10 rounded-[2rem] border border-[#ddd4c6] bg-[rgba(255,251,245,0.84)] p-6 shadow-[0_24px_70px_rgba(44,40,31,0.08)] lg:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.95fr)] lg:gap-14 lg:p-10">
            <div>
              <SectionTitle
                title={homeData.atmosphere.title}
                subtitle={homeData.atmosphere.subtitle}
                description={homeData.atmosphere.description}
                align="left"
              />
              <div className="mt-8 space-y-5 text-[15px] leading-8 text-[#576156] lg:text-base">
                {homeData.atmosphere.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="grid gap-4">
              {homeData.atmosphere.notes.map((note) => (
                <div
                  key={note.title}
                  className="rounded-[1.5rem] border border-[#e5dbc9] bg-white p-5 shadow-[0_12px_36px_rgba(36,34,28,0.06)]"
                >
                  <h3 className="serif-title text-2xl text-[#1d261f]">{note.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#5f6257]">{note.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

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
