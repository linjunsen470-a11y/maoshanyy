import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { faqData } from '@/data/faqData';
import { pageSEO, buildStructuredData, structuredDataTemplates } from '@/data/seoData';
import { HeroSection } from '@/components/HeroSection';
import { SectionTitle } from '@/components/SectionTitle';
import { SEO } from '@/components/SEO';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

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
        />

        <section className="py-16 lg:py-24">
          <div className="page-shell">
            <SectionTitle
              subtitle="先看这里"
              title={faqData.intro.title}
              description={faqData.intro.description}
            />

            <div className="mt-10 grid gap-6 lg:mt-12 lg:grid-cols-2">
              {faqData.categories.map((category) => (
                <section key={category.id} className="clean-card p-6 sm:p-7">
                  <div className="border-b border-[#e5e1d7] pb-4">
                    <h3 className="serif-title text-xl text-[#1c241e]">
                      {category.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-6 text-[#586159]">
                      {category.description}
                    </p>
                  </div>

                  <Accordion type="single" collapsible className="w-full">
                    {category.questions.map((item) => (
                      <AccordionItem
                        key={item.id}
                        value={item.id}
                        className="border-[#e5e1d7] last:border-b-0"
                      >
                        <AccordionTrigger className="py-4 text-left text-[15px] font-medium leading-7 text-[#1c241e] hover:no-underline">
                          {item.question}
                        </AccordionTrigger>
                        <AccordionContent className="pb-4 text-sm leading-7 text-[#586159]">
                          <p>{item.answer}</p>
                          {item.relatedLinks?.length ? (
                            <div className="mt-3.5 flex flex-wrap gap-3">
                              {item.relatedLinks.map((link) => (
                                <Link
                                  key={link.url}
                                  to={link.url}
                                  className="inline-flex items-center gap-1 text-sm font-medium text-[#244634] hover:text-[#1b3628]"
                                >
                                  <span>{link.title}</span>
                                  <ArrowRight className="h-3.5 w-3.5" />
                                </Link>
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

            <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#d6e2d7] bg-[#eef3ee] p-6 sm:flex-row sm:items-center sm:p-8">
              <div>
                <h2 className="serif-title text-2xl text-[#1c241e]">
                  还有具体疑问？欢迎实地来看一看
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-7 text-[#586159]">
                  图文答疑能帮您建立初步了解，是否适合长期居住，仍建议与家人到园区实地走走看看。
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#244634] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1b3628]"
                >
                  <span>预约参观</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/gallery"
                  className="inline-flex min-h-[44px] items-center rounded-lg border border-[#cad7cb] bg-white px-5 py-2.5 text-sm font-medium text-[#1c241e] transition-colors duration-150 hover:border-[#244634] hover:text-[#244634]"
                >
                  查看实景
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
