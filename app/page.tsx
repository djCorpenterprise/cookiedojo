import Link from 'next/link';
import Image from 'next/image';

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative bg-cream-light overflow-hidden">
        <div className="relative h-[580px] md:h-[680px] lg:h-[760px]">
          <Image
            src="/images/hero-sushi-bamboo.jpg"
            alt="Cookie Dojo custom treats display"
            fill
            priority
            className="object-cover object-right"
            sizes="100vw"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(245,239,224,0.97) 0%, rgba(245,239,224,0.85) 30%, rgba(245,239,224,0.4) 50%, rgba(245,239,224,0) 70%)',
            }}
            aria-hidden
          />
          <div className="relative h-full max-w-content mx-auto px-6 md:px-10">
            <div className="relative z-10 h-full flex items-center">
              <div className="max-w-xl">
                <p className="eyebrow mb-5">St. Johns County, FL 32259</p>
                <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl leading-[1.05] text-espresso tracking-tight">
                  Boutique Custom
                  <br />
                  Treats for Every
                  <br />
                  <span className="text-rose italic">Celebration.</span>
                </h1>
                <div className="divider-ornament my-8 !justify-start">
                  <div className="diamond" />
                </div>
                <p className="text-lg md:text-xl text-espresso/80 leading-relaxed max-w-md">
                  Custom edible image treats, personalized designs, and
                  handcrafted desserts for graduations, corporate events, and
                  special celebrations.
                </p>
                <p className="mt-3 text-sm text-espresso/60 tracking-wide uppercase">
                  Local Pickup Available by Appointment
                </p>
                <div className="mt-10 flex flex-col sm:flex-row gap-4">
                  <Link href="/quote" className="btn-primary">
                    Request a Quote
                  </Link>
                  <Link href="/menu" className="btn-secondary">
                    View Menu
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VALUE PROPS */}
      <section className="bg-cream py-20 md:py-28">
        <div className="max-w-content mx-auto px-6 md:px-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="eyebrow mb-4">The Cookie Dojo Way</p>
            <h2 className="font-serif text-4xl md:text-5xl text-espresso leading-tight">
              Every treat, made with intention.
            </h2>
            <div className="divider-ornament mt-6">
              <div className="diamond" />
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-10 md:gap-12">
            <ValueProp
              title="Handcrafted"
              body="Every order is made to order in small batches. No factory lines, no shortcuts — just real ingredients and attention to detail."
            />
            <ValueProp
              title="Custom Designed"
              body="Logo match, color match, edible images, and personalized designs — we bring your brand or event to life in edible form."
            />
            <ValueProp
              title="Design Approval Included"
              body="Every custom order includes a design approval process before production begins. You review and approve every detail with confidence."
            />
          </div>
        </div>
      </section>

      <section className="bg-cream-light py-14 md:py-20" aria-labelledby="farmhouse-feature">
        <div className="max-w-content mx-auto grid items-center gap-8 px-6 md:grid-cols-2 md:px-10 lg:gap-14">
          <div className="relative aspect-[5/4] overflow-hidden rounded-lg bg-cream-dark">
            <Image src="/images/photo-4932.webp" alt="Farmhouse chocolate chunk cookies beside decorated pretzel twists" fill sizes="(min-width: 768px) 48vw, 100vw" className="object-cover object-top" />
          </div>
          <div>
            <p className="eyebrow mb-3">From the Dojo</p>
            <h2 id="farmhouse-feature" className="font-serif text-4xl leading-tight text-espresso">Inside the Farmhouse Cookie</h2>
            <p className="mt-4 max-w-lg leading-relaxed text-espresso/80">Brown butter, Italian flour, and three kinds of chocolate. See what goes into each batch of our Farmhouse Triple Chocolate Chunk Cookies.</p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link href="/farmhouse-cookie" className="btn-primary">Read the Cookie Story</Link>
              <Link href="/menu#a-la-carte" className="btn-secondary">See Pricing</Link>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED COLLECTIONS */}
      <section className="bg-cream-light py-20 md:py-28">
        <div className="max-w-content mx-auto px-6 md:px-10">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="eyebrow mb-4">Our Collections</p>
            <h2 className="font-serif text-4xl md:text-5xl text-espresso leading-tight">
              Every occasion, beautifully covered.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <CollectionCard
              image="/images/graduation-rk-pops.jpg"
              alt="Graduation rice krispy treats with edible images and ribbon"
              title="Graduation Collection"
              href="/gallery"
            />
            <CollectionCard
              image="/images/corporate-oreos.jpg"
              alt="Custom dipped Oreos in school and corporate colors"
              title="Corporate Collection"
              href="/corporate"
            />
            <CollectionCard
              image="/images/photo-4927.webp"
              alt="White chocolate treats with yellow lemon and floral details"
              title="Lemon &amp; Floral Treats"
              href="/gallery"
            />
            <CollectionCard
              image="/images/edible-image-cakesicles.jpg"
              alt="Cakesicles with personalized edible image photo frames"
              title="Personalized Photo Treats"
              href="/gallery"
            />
          </div>

          <div className="text-center mt-12">
            <Link href="/gallery" className="btn-secondary">
              View Full Gallery
            </Link>
          </div>
        </div>
      </section>

      {/* HOW TO ORDER */}
      <section className="bg-cream py-20 md:py-28">
        <div className="max-w-content mx-auto px-6 md:px-10">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="eyebrow mb-4">Simple Process</p>
            <h2 className="font-serif text-4xl md:text-5xl text-espresso leading-tight">
              How to order.
            </h2>
            <div className="divider-ornament mt-6">
              <div className="diamond" />
            </div>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Submit a Quote Request', body: 'Tell us about your event, treat preferences, colors, and quantity.' },
              { step: '02', title: 'Review and Approve Design', body: "You'll receive a personalized design mockup to review and approve before production begins." },
              { step: '03', title: 'Confirm Your Order', body: 'Review final pricing, confirm your order, and pay your deposit to lock in your date.' },
              { step: '04', title: 'Pickup and Enjoy', body: 'Pick up your beautifully packaged treats in St. Johns County by appointment.' },
            ].map(({ step, title, body }) => (
              <div key={step} className="text-center md:text-left">
                <p className="eyebrow !text-rose mb-3">{step}</p>
                <h3 className="font-serif text-xl text-espresso mb-3">{title}</h3>
                <div className="w-10 h-px bg-sage mb-4 mx-auto md:mx-0" />
                <p className="text-espresso/70 text-sm leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DESIGN APPROVAL DIFFERENTIATOR */}
      <section className="bg-cream-light py-20 md:py-24">
        <div className="max-w-content mx-auto px-6 md:px-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="eyebrow mb-4">Our Differentiator</p>
              <h2 className="font-serif text-4xl md:text-5xl text-espresso leading-tight">
                Design approval before every order.
              </h2>
              <div className="divider-ornament mt-6 !justify-start">
                <div className="diamond" />
              </div>
              <p className="mt-6 text-espresso/75 leading-relaxed">
                Every custom Cookie Dojo order includes a personalized design
                approval board before a single treat is made. You select the
                theme, colors, treat assortment, edible images, and final
                quantities. We send you a design mockup for your review and
                approval — so you know exactly what you are getting before
                production begins.
              </p>
              <ul className="mt-6 space-y-2 text-espresso/70 text-sm">
                {['Theme and color selection', 'Edible image approvals', 'Treat assortment confirmation', 'Final quantity sign-off', 'Packaging and presentation review'].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="text-sage">◆</span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Link href="/quote" className="btn-primary">
                  Start Your Order
                </Link>
              </div>
            </div>
            <div className="relative aspect-[4/5] shadow-[0_30px_60px_-20px_rgba(61,40,23,0.25)]">
              <Image
                src="/images/edible-image-cakesicles.jpg"
                alt="Custom edible image cakesicles with personalized photo frames"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SIGNATURE PRODUCTS */}
      <section className="bg-cream py-20 md:py-28">
        <div className="max-w-content mx-auto px-6 md:px-10">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="eyebrow mb-4">Signature Offerings</p>
            <h2 className="font-serif text-4xl md:text-5xl text-espresso leading-tight">
              What we make best.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <PhotoCard
              image="/images/edible-image-cakesicles.jpg"
              alt="Custom cakesicles with edible image photo frames"
              title="Custom Cakesicles"
              description="Signature cakesicles with personalized edible images, floral designs, and custom color palettes."
            />
            <PhotoCard
              image="/images/floral-oreos.jpg"
              alt="Personalized edible image dipped Oreos"
              title="Edible Image Treats"
              description="Your photo, company logo, or custom design printed on edible images and applied to dipped treats."
            />
            <PhotoCard
              image="/images/candy-sushi.jpg"
              alt="Cookie Dojo signature candy sushi tray"
              title="Candy Sushi Trays"
              description="Our signature showstopper. Always steals the show at any table."
            />
            <PhotoCard
              image="/images/corporate-oreos.jpg"
              alt="Dipped Oreos in custom school or brand colors"
              title="Dipped Oreos"
              description="Color-matched dipped Oreos with drizzle, sprinkles, and custom design elements."
            />
            <PhotoCard
              image="/images/graduation-rk-pops.jpg"
              alt="Rice Krispie treat pops with graduation edible images"
              title="Rice Krispie Treats"
              description="Dipped and decorated rice krispy treats with ribbons, edible images, and themed details."
            />
            <PhotoCard
              image="/images/gift-box-pink.jpg"
              alt="Custom gift box with assorted boutique treats"
              title="Custom Gift Boxes"
              description="Curated gift boxes with a mix of treats, themed packaging, and personalized cards."
            />
          </div>

          <div className="text-center mt-12">
            <Link href="/menu" className="btn-secondary">
              See Full Menu and Pricing
            </Link>
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section className="bg-espresso text-cream-light py-20 md:py-24">
        <div className="max-w-content mx-auto px-6 md:px-10 text-center">
          <p className="eyebrow !text-sage-light mb-4">Planning Something Special?</p>
          <h2 className="font-serif text-4xl md:text-5xl leading-tight max-w-3xl mx-auto">
            Graduations, corporate gifting, birthdays, weddings — we do it all.
          </h2>
          <p className="mt-6 text-cream/75 max-w-xl mx-auto">
            Tell us about your event and we will put together a custom quote.
            A 2-week lead time is recommended for larger orders.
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

function ValueProp({ title, body }: { title: string; body: string }) {
  return (
    <div className="text-center md:text-left">
      <h3 className="font-serif text-2xl text-espresso mb-3">{title}</h3>
      <div className="w-10 h-px bg-sage mb-4 mx-auto md:mx-0" />
      <p className="text-espresso/70 leading-relaxed">{body}</p>
    </div>
  );
}

function CollectionCard({
  image,
  alt,
  title,
  href,
}: {
  image: string;
  alt: string;
  title: string;
  href: string;
}) {
  return (
    <a href={href} className="group block overflow-hidden relative aspect-[3/4] bg-cream-dark">
      <Image
        src={image}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, 25vw"
        className="object-cover group-hover:scale-105 transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-espresso/10 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-5">
        <h3 className="font-serif text-xl text-cream-light leading-tight">{title}</h3>
        <p className="text-cream/70 text-xs tracking-wider uppercase mt-1 group-hover:text-sage-light transition-colors">
          View Collection
        </p>
      </div>
    </a>
  );
}

function PhotoCard({
  image,
  alt,
  title,
  description,
}: {
  image: string;
  alt: string;
  title: string;
  description: string;
}) {
  return (
    <div className="group bg-cream border border-espresso/10 hover:border-sage transition-colors overflow-hidden flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden bg-cream-dark">
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-7 flex flex-col flex-1">
        <h3 className="font-serif text-2xl text-espresso mb-2">{title}</h3>
        <p className="text-espresso/70 text-sm leading-relaxed flex-1">
          {description}
        </p>
      </div>
    </div>
  );
}
