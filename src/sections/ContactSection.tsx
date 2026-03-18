import { homeData } from '@/data/homeData';
import { SectionTitle } from '@/components/SectionTitle';
import { QRCodeSection } from '@/components/QRCodeSection';
import { ContactForm } from '@/components/ContactForm';

export function ContactSection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="page-shell relative overflow-hidden rounded-[2rem] bg-[linear-gradient(135deg,#183025_0%,#244634_58%,#2d5740_100%)] px-6 py-12 shadow-[0_28px_80px_rgba(28,54,41,0.26)] lg:px-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(201,169,98,0.22),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.08),transparent_30%)]" />
        <SectionTitle
          title={homeData.contact.title}
          subtitle="Visit & Contact"
          description={homeData.contact.subtitle}
          light
        />

        <div className="relative mt-12 mx-auto grid max-w-5xl grid-cols-1 gap-8 lg:mt-16 lg:grid-cols-2 lg:gap-12">
          <QRCodeSection />
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
