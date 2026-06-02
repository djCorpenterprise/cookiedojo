import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Corporate Services | Cookie Dojo',
  description:
    'Custom branded desserts, client gifting, edible image treats, and corporate events from Cookie Dojo in St. Johns County, FL. Logo and color matching, personalized thank-you cards.',
};

export default function CorporatePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-cream-light pt-16 md:pt-24 pb-20">
        <div className="max-w-content mx-auto px-6 md:px-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="eyebrow mb-4">For Business</p>
              <h1 className="font-serif text-5xl md:text-6xl leading-[1.05] text-espresso">
                Corporate <span className="italic text-rose">Gifting</span> &amp;
                Branded Desserts.
              </h1>
              <div className="divider-ornament mt-8 !justify-start">
                <div className="diamond" />
              </div>
              <p className="mt-6 text-lg text-espresso/75 leading-relaxed max-w-2xl">
                Make your next client meeting, employee recognition event, or
                holiday gifting campaign unforgettable. We create custom treats
                matched to your brand, with personalized thank-you cards included.
              </p>
              <p className="mt-3 text-sm text-espresso/60 tracking-wide uppercase">
                St. Johns County, FL — Local Pickup by Appointment
              </p>
              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <Link href="/quote" className="btn-primary">
                  Request a Corporate Quote
                </Link>
                <Link href="/menu" className="btn-secondary">
                  View Menu
                </Link>
              </div>
            </div>
            <div className="relative aspect-[4/5] lg:h-[620px] lg:aspect-auto shadow-[0_30px_60px_-20px_rgba(61,40,23,0.25)]">
              <Image
                src="/images/corporate-oreos.jpg"
                alt="Custom dipped Oreos in corporate brand colors"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Edible Image Section */}
      <section className="bg-cream py-20 md:py-24">
        <div className="max-w-content mx-auto px-6 md:px-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="eyebrow mb-4">Our Specialty</p>
            <h2 className="font-serif text-4xl md:text-5xl text-espresso leading-tight">
              Custom edible image treats.
            </h2>
            <div className="divider-ornament mt-6">
              <div className="diamond" />
            </div>
            <p className="mt-6 text-espresso/70 leading-relaxed">
              We print your logo, photo, or custom design directly onto food-safe
              edible images and apply them to cakesicles, dipped Oreos, rice
              krispy treats, and more. Perfect for corporate branding, employee
              recognition, client appreciation, and special events.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              { title: 'Company Logos', desc: 'Brand-matched colors and logo-printed edible images on your choice of treats.' },
              { title: 'Employee Recognition', desc: 'Personalized treats for employee awards, milestones, and appreciation gifts.' },
              { title: 'Client Appreciation', desc: 'Memorable gifting that leaves a lasting impression on your best clients.' },
              { title: 'Corporate Events', desc: 'Themed dessert trays for conferences, trade shows, launches, and retreats.' },
            ].map(({ title, desc }) => (
              <div key={title} className="bg-cream-light border border-espresso/10 p-6">
                <span className="text-sage text-xl">◆</span>
                <h3 className="font-serif text-xl text-espresso mt-3 mb-2">{title}</h3>
                <p className="text-espresso/70 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <ThemedShot
              image="/images/edible-image-cakesicles.jpg"
              alt="Cakesicles with personalized edible image photo frames"
              caption="Edible Image Cakesicles"
            />
            <ThemedShot
              image="/images/floral-oreos.jpg"
              alt="Floral edible image dipped Oreos"
              caption="Edible Image Oreos"
            />
            <ThemedShot
              image="/images/graduation-rk-pops.jpg"
              alt="Custom edible image rice krispy treats"
              caption="Edible Image Rice Krispy Treats"
            />
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="bg-cream-light py-20 md:py-24">
        <div className="max-w-content mx-auto px-6 md:px-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="eyebrow mb-4">What&apos;s Included</p>
            <h2 className="font-serif text-4xl md:text-5xl text-espresso leading-tight">
              The full white-glove treatment.
            </h2>
            <div className="divider-ornament mt-6">
              <div className="diamond" />
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Feature
              number="01"
              title="Logo &amp; Color Matching"
              body="Brand-matched colors and logo-printed edible images on cookies, cakesicles, and dipped treats."
            />
            <Feature
              number="02"
              title="Design Approval Included"
              body="You receive a personalized design approval board before production begins — review every detail with confidence."
            />
            <Feature
              number="03"
              title="Personalized Cards"
              body="Thank-you cards or personalized notes included with every corporate order — perfect for client gifting."
            />
            <Feature
              number="04"
              title="Premium Packaging"
              body="Themed gift boxes, individually wrapped treats, and presentation-ready trays for events."
            />
          </div>
        </div>
      </section>

      {/* Perfect For */}
      <section className="bg-cream py-20 md:py-24">
        <div className="max-w-content mx-auto px-6 md:px-10">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="eyebrow mb-4">Perfect For</p>
            <h2 className="font-serif text-4xl md:text-5xl text-espresso leading-tight">
              Every occasion, covered.
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
            {[
              'Client appreciation gifts',
              'Employee recognition',
              'Holiday gifting campaigns',
              'Office parties and events',
              'Conference and trade show giveaways',
              'Real estate closing gifts',
              'Graduation celebrations',
              'Weddings and bridal showers',
              'Corporate retreats',
              'Product launches',
              'Birthday celebrations',
              'Special events',
            ].map((item) => (
              <div
                key={item}
                className="bg-cream-light border border-espresso/10 px-6 py-5 flex items-center gap-3"
              >
                <span className="text-sage text-xl">◆</span>
                <span className="text-espresso">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-cream-light py-20 md:py-24">
        <div className="max-w-3xl mx-auto px-6 md:px-10">
          <div className="text-center mb-12">
            <p className="eyebrow mb-4">How It Works</p>
            <h2 className="font-serif text-4xl md:text-5xl text-espresso leading-tight">
              Ordering and Payment.
            </h2>
            <div className="divider-ornament mt-6">
              <div className="diamond" />
            </div>
          </div>

          <ol className="space-y-6">
            <Step number="1" title="Submit a Quote Request" body="Tell us about your event, what you are thinking, and when you need it. The more detail, the better." />
            <Step number="2" title="Review Your Design Approval" body="You will receive a personalized design mockup to review and approve before a single treat is made." />
            <Step number="3" title="Receive a Custom Quote" body="We will review your request and send a detailed quote, usually within 24 to 48 hours." />
            <Step number="4" title="Confirm and Pay" body="Once you approve the quote, confirm your order with a deposit. Your order is confirmed as soon as payment is received." />
            <Step number="5" title="Pickup Your Order" body="Your order is prepared by hand and ready for pickup in St. Johns County by appointment — fresh, branded, and ready to impress." />
          </ol>

          {/* Policies */}
          <div className="mt-14 bg-cream border border-sage/30 p-8">
            <h3 className="eyebrow !text-sage-dark mb-4">Please Note</h3>
            <ul className="space-y-3 text-espresso/80 text-sm leading-relaxed">
              <li>
                <strong className="text-espresso">Minimum lead time:</strong>{' '}
                2-week notice recommended for corporate and large event orders.
              </li>
              <li>
                <strong className="text-espresso">Minimum order:</strong> 2
                dozen minimum for corporate and event orders.
              </li>
              <li>
                <strong className="text-espresso">Deposit required:</strong>{' '}
                50% deposit required to book. Final payment due at pickup.
              </li>
              <li>
                <strong className="text-espresso">Pickup only:</strong>{' '}
                Local pickup available by appointment in St. Johns County, FL 32259.
              </li>
              <li>
                <strong className="text-espresso">Rush orders:</strong>{' '}
                Orders needed in under 10 days may be accepted at our discretion
                with a rush fee.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-espresso text-cream-light py-20">
        <div className="max-w-content mx-auto px-6 md:px-10 text-center">
          <h2 className="font-serif text-4xl md:text-5xl leading-tight">
            Let&apos;s create something memorable.
          </h2>
          <p className="mt-6 text-cream/75 max-w-xl mx-auto">
            Share your vision with us and we will put together a custom quote.
          </p>
          <div className="mt-10">
            <Link
              href="/quote"
              className="inline-flex items-center justify-center px-8 py-4 bg-cream-light text-espresso font-medium tracking-wider uppercase text-sm hover:bg-rose hover:text-cream-light transition-colors"
            >
              Request Your Quote
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function Feature({ number, title, body }: { number: string; title: string; body: string }) {
  return (
    <div>
      <p className="eyebrow !text-rose mb-3">{number}</p>
      <h3
        className="font-serif text-2xl text-espresso mb-3"
        dangerouslySetInnerHTML={{ __html: title }}
      />
      <div className="w-10 h-px bg-sage mb-4" />
      <p className="text-espresso/70 text-sm leading-relaxed">{body}</p>
    </div>
  );
}

function ThemedShot({ image, alt, caption }: { image: string; alt: string; caption: string }) {
  return (
    <div>
      <div className="relative aspect-[4/5] overflow-hidden bg-cream-dark">
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover"
        />
      </div>
      <p className="mt-4 text-center eyebrow !text-rose">{caption}</p>
    </div>
  );
}

function Step({ number, title, body }: { number: string; title: string; body: string }) {
  return (
    <li className="flex gap-5">
      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-sage text-cream-light flex items-center justify-center font-serif text-xl">
        {number}
      </div>
      <div className="pt-1">
        <h3 className="font-serif text-xl text-espresso mb-2">{title}</h3>
        <p className="text-espresso/70 leading-relaxed">{body}</p>
      </div>
    </li>
  );
}
