import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'FAQ | Cookie Dojo',
  description:
    'Frequently asked questions about ordering from Cookie Dojo — lead times, custom designs, edible images, pickup, and more. St. Johns County, FL 32259.',
};

const faqs = [
  {
    q: 'How far in advance should I order?',
    a: 'A 2-week lead time is recommended for most orders. For larger orders, corporate gifting, or weddings, the sooner the better. Rush orders under 10 days may be accommodated at our discretion with a rush fee.',
  },
  {
    q: 'Can you match my party colors?',
    a: 'Yes — color matching is one of our specialties. When you submit your quote request, simply share your color palette or inspiration photos and we will coordinate everything to match.',
  },
  {
    q: 'Can you add photos or company logos?',
    a: 'Absolutely. We specialize in custom edible image treats. Your photo, logo, or design can be printed on food-safe edible images and applied to cakesicles, dipped Oreos, rice krispy treats, and more.',
  },
  {
    q: 'What are your minimum order quantities?',
    a: 'For most a la carte items, there is no strict minimum, though half-dozen or dozen quantities are standard. For corporate and event orders, a 2-dozen minimum applies. Party packages start at 18 treats.',
  },
  {
    q: 'How does pickup work?',
    a: 'Cookie Dojo offers local pickup by appointment in St. Johns County, FL 32259. Once your order is confirmed, we will coordinate a pickup date and time. Any exception must be confirmed in your written quote.',
  },
  {
    q: 'Do you offer corporate gifting?',
    a: 'Yes. We create custom branded desserts for client appreciation, employee recognition, holiday gifting campaigns, conferences, and corporate events. Logo matching, edible images, and personalized packaging are all available.',
  },
  {
    q: 'How does the design approval process work?',
    a: 'Every custom order includes a design approval process before production begins. You will receive a personalized design approval board showing your theme, colors, treat assortment, and edible image selections. You review and approve every detail before a single treat is made.',
  },
  {
    q: 'What payment methods do you accept?',
    a: 'We require a 50% deposit to book your order. Final payment is due at pickup. Payment details are provided when your quote is confirmed.',
  },
  {
    q: 'How much notice is needed for graduation orders?',
    a: 'Graduation season is our busiest time. We recommend booking at least 3 to 4 weeks in advance for graduation orders, especially for larger quantities or fully custom designs.',
  },
];

export default function FAQPage() {
  return (
    <>
      <section className="bg-cream-light pt-16 md:pt-24 pb-12">
        <div className="max-w-content mx-auto px-6 md:px-10 text-center">
          <p className="eyebrow mb-4">Questions</p>
          <h1 className="font-serif text-5xl md:text-6xl text-espresso">
            Frequently Asked
          </h1>
          <div className="divider-ornament mt-6">
            <div className="diamond" />
          </div>
          <p className="mt-6 max-w-xl mx-auto text-espresso/70 leading-relaxed">
            Everything you need to know before placing an order. Still have
            questions? Reach out at{' '}
            <a href="mailto:cookiedojojax@gmail.com" className="text-sage-dark hover:underline">
              cookiedojojax@gmail.com
            </a>
            .
          </p>
        </div>
      </section>

      <section className="bg-cream py-16 md:py-20">
        <div className="max-w-3xl mx-auto px-6 md:px-10">
          <div className="space-y-0 divide-y divide-espresso/10">
            {faqs.map(({ q, a }, i) => (
              <div key={i} className="py-8">
                <h2 className="font-serif text-2xl text-espresso mb-4">{q}</h2>
                <p className="text-espresso/70 leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-espresso text-cream-light py-20">
        <div className="max-w-content mx-auto px-6 md:px-10 text-center">
          <h2 className="font-serif text-4xl md:text-5xl leading-tight">
            Still have questions?
          </h2>
          <p className="mt-6 text-cream/75 max-w-xl mx-auto">
            Reach out directly or submit a quote request and we will follow up
            with everything you need.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/quote"
              className="inline-flex items-center justify-center px-8 py-4 bg-cream-light text-espresso font-medium tracking-wider uppercase text-sm hover:bg-rose hover:text-cream-light transition-colors"
            >
              Request a Quote
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 border border-cream-light text-cream-light font-medium tracking-wider uppercase text-sm hover:bg-cream-light hover:text-espresso transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
