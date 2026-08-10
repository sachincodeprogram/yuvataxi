import SectionHeading from '../common/SectionHeading';
import FaqAccordion from '../common/FaqAccordion';
import { FAQS } from '../../data/constants';

export default function Faq() {
  return (
    <section className="bg-slate-50 py-20 sm:py-28">
      <div className="container-app max-w-3xl">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know before you book."
        />
        <div className="mt-10">
          <FaqAccordion items={FAQS} />
        </div>
      </div>
    </section>
  );
}
