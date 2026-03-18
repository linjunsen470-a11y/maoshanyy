import { Link } from 'react-router-dom';
import { faqData } from '@/data/faqData';
import { pageSEO, buildStructuredData, structuredDataTemplates } from '@/data/seoData';
import { HeroSection } from '@/components/HeroSection';
import { SectionTitle } from '@/components/SectionTitle';
import { SEO } from '@/components/SEO';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';

export function FAQ() {
  const seo = pageSEO.faq;
  const allQuestions = faqData.categories.flatMap((category) => category.questions);
  const structuredData = buildStructuredData({
    breadcrumbItems: [
      { name: '首页', url: '/' },
      { name: '常见问题', url: '/faq' },
    ],
    extra: [
      structuredDataTemplates.faqPage(
        allQuestions.map((item) => ({ question: item.question, answer: item.answer }))
      ),
    ],
  });

  return (
    <>
      <SEO
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
        ogImage={seo.ogImage}
        canonical="/faq"
        structuredData={structuredData}
      />

      <main>
        <HeroSection
          title={faqData.hero.title}
          subtitle={faqData.hero.subtitle}
          description={faqData.hero.description}
          highlights={faqData.hero.highlights}
          backgroundImage={faqData.hero.image}
          minHeight="58vh"
        />

        <section className="py-20 lg:py-28">
          <div className="page-shell">
            <SectionTitle
              title={faqData.intro.title}
              subtitle="先看这里"
              description={faqData.intro.description}
            />

            <div className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-2">
              {faqData.categories.map((category) => (
                <section
                  key={category.id}
                  className="surface-card rounded-[2rem] p-6 lg:p-7"
                >
                  <div className="mb-5">
                    <p className="text-xs uppercase tracking-[0.28em] text-[#7a6442]">
                      {category.title}
                    </p>
                    <p className="mt-3 text-sm leading-7 text-[#5f6257]">
                      {category.description}
                    </p>
                  </div>

                  <Accordion type="single" collapsible className="w-full">
                    {category.questions.map((item) => (
                      <AccordionItem
                        key={item.id}
                        value={item.id}
                        className="border-[#ded2c0]"
                      >
                        <AccordionTrigger className="py-5 text-base leading-7 text-[#1d261f] hover:no-underline">
                          {item.question}
                        </AccordionTrigger>
                        <AccordionContent className="pb-5 text-sm leading-7 text-[#5f6257]">
                          <p>{item.answer}</p>
                          {item.relatedLinks?.length ? (
                            <div className="mt-4 flex flex-wrap gap-3">
                              {item.relatedLinks.map((link) => (
                                <Button
                                  key={link.url}
                                  asChild
                                  variant="outline"
                                  className="h-10 rounded-full border-[#d9ccb8] bg-white text-[#1e2a21] hover:bg-[#f5efe4]"
                                >
                                  <Link to={link.url}>{link.title}</Link>
                                </Button>
                              ))}
                            </div>
                          ) : null}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </section>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 lg:py-24">
          <div className="page-shell">
            <div className="rounded-[2rem] bg-[#163023] px-6 py-10 text-center shadow-[0_28px_80px_rgba(19,34,24,0.22)] lg:px-10">
              <SectionTitle
                title="问题最好留到现场继续问"
                subtitle="来园感受"
                description="这些问题能先帮您了解个大概，但适不适合长期居住，还是更建议您到现场走一走、看一看。"
                light
              />
              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button asChild className="h-12 rounded-full bg-[#d3b06b] px-7 text-[#162018] hover:bg-[#ddb978]">
                  <Link to="/contact">预约参观</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="h-12 rounded-full border-white/30 bg-white/5 px-7 text-white hover:bg-white hover:text-[#172017]"
                >
                  <Link to="/gallery">查看实景</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
