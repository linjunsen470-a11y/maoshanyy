import { homeData } from '@/data/homeData';
import { pageSEO, buildStructuredData } from '@/data/seoData';
import { HeroSection } from '@/components/HeroSection';
import { SectionTitle } from '@/components/SectionTitle';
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
          title={homeData.hero.title}
          subtitle={homeData.hero.subtitle}
          description={homeData.hero.description}
          highlights={homeData.hero.highlights}
          stats={homeData.hero.stats}
          ctaPrimary={{ label: homeData.hero.ctaPrimary, href: '/about' }}
          ctaSecondary={{ label: homeData.hero.ctaSecondary, href: '/contact' }}
          backgroundImage={homeData.hero.backgroundImage}
          panelImage={homeData.hero.panelImage}
          panelImageAlt={homeData.hero.panelImageAlt}
        />

        <ValueSection />
        <OverviewSection />

        <section className="py-20 lg:py-28">
          <div className="page-shell">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,0.98fr)_minmax(360px,1.02fr)] lg:gap-12">
              <div className="surface-card rounded-[2rem] p-6 lg:p-8">
                <SectionTitle
                  title={homeData.projectStrength.title}
                  subtitle={homeData.projectStrength.subtitle}
                  description={homeData.projectStrength.description}
                  align="left"
                />
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {homeData.projectStrength.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-[1.5rem] border border-[#deceb9] bg-white p-5 shadow-[0_12px_36px_rgba(39,37,29,0.06)]"
                    >
                      <p className="text-3xl font-semibold text-[#20402f]">{metric.value}</p>
                      <p className="mt-2 text-base text-[#1c261f]">{metric.label}</p>
                      <p className="mt-3 text-sm leading-7 text-[#5f6257]">{metric.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {homeData.projectStrength.gallery.map((image, index) => (
                  <div
                    key={image.alt}
                    className={`image-shell ${
                      index === 0 ? 'aspect-[5/4] sm:col-span-2' : 'aspect-[4/4.5]'
                    }`}
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      style={image.objectPosition ? { objectPosition: image.objectPosition } : undefined}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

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

        <section className="py-20 lg:py-28">
          <div className="page-shell">
            <SectionTitle
              title={homeData.serviceMatrix.title}
              subtitle={homeData.serviceMatrix.subtitle}
              description={homeData.serviceMatrix.description}
            />

            <div className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-5">
              {homeData.serviceMatrix.items.map((item) => (
                <div
                  key={item.title}
                  className="surface-card rounded-[1.75rem] p-5 text-left"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-[1.2rem] bg-[#234533] text-2xl font-semibold text-white">
                    {item.title}
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-[#1d261f]">{item.heading}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#5f6257]">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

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

        <GalleryPreviewSection />
        <ContactSection />
      </main>
    </>
  );
}
