import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About | Cookie Dojo',
  description:
    'Cookie Dojo is a boutique treat studio in St. Johns County, Florida, handcrafting custom edible image desserts for graduations, corporate events, and special celebrations.',
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-cream-light pt-16 md:pt-24 pb-20">
        <div className="max-w-3xl mx-auto px-6 md:px-10">
          <div className="text-center">
            <p className="eyebrow mb-4">Our Story</p>
            <h1 className="font-serif text-5xl md:text-6xl text-espresso leading-tight">
              Small batch. Big heart.
            </h1>
            <div className="divider-ornament mt-6">
              <div className="diamond" />
            </div>
          </div>

          <div className="prose prose-lg max-w-none mt-12 space-y-6 text-espresso/80 leading-relaxed">
            <p className="text-xl">
              Cookie Dojo was born right here in St. Johns County from a simple
              belief: every treat should feel like a gift. Beautifully made,
              carefully packaged, and unmistakably handcrafted.
            </p>
            <p>
              What started as baking for friends and family has grown into
              something we are genuinely proud of. Today we create desserts for
              weddings, corporate gifting, client appreciation, graduations,
              birthdays, and all the moments in between. Every single order is
              made by hand, in small batches, with the kind of attention to
              detail you can actually taste.
            </p>
            <p>
              We have a soft spot for custom edible image treats and
              personalized designs. Logo-matched colors, themed packaging,
              handwritten notes. The kind of touches that turn a treat into a
              keepsake. Whether you need a tray of cakesicles for a graduation
              party, a candy sushi tray for a birthday, or a hundred branded
              treats for a corporate event, we bring the same care to your
              order that we would bring to our own family&apos;s table.
            </p>
            <p>
              Because that is exactly what this is. Family recipes. Family
              care. Shared with yours.
            </p>
          </div>

          {/* Signature block */}
          <div className="mt-16 text-center">
            <p className="font-serif text-2xl italic text-rose">— Betty</p>
            <p className="eyebrow mt-2">Baker &amp; Owner</p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-cream py-20">
        <div className="max-w-content mx-auto px-6 md:px-10">
          <div className="grid md:grid-cols-3 gap-10 text-center">
            <Value
              title="Handmade"
              body="Every treat is made fresh for your order. Small batches, real ingredients, and no shortcuts. Ever."
            />
            <Value
              title="Personal"
              body="Your colors, your theme, your vision. We take the time to get every detail right so it feels like it was made just for you."
            />
            <Value
              title="Local"
              body="We are proud to be rooted in St. Johns County. Every order is available for local pickup by appointment."
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-espresso text-cream-light py-20">
        <div className="max-w-content mx-auto px-6 md:px-10 text-center">
          <h2 className="font-serif text-4xl md:text-5xl leading-tight">
            Ready to work together?
          </h2>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/quote"
              className="inline-flex items-center justify-center px-8 py-4 bg-cream-light text-espresso font-medium tracking-wider uppercase text-sm hover:bg-rose hover:text-cream-light transition-colors"
            >
              Request a Quote
            </Link>
            <Link
              href="/menu"
              className="inline-flex items-center justify-center px-8 py-4 border border-cream-light text-cream-light font-medium tracking-wider uppercase text-sm hover:bg-cream-light hover:text-espresso transition-colors"
            >
              View Menu
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function Value({ title, body }: { title: string; body: string }) {
  return (
    <div>
      <h3 className="font-serif text-2xl text-espresso mb-3">{title}</h3>
      <div className="w-10 h-px bg-sage mx-auto mb-4" />
      <p className="text-espresso/70 leading-relaxed">{body}</p>
    </div>
  );
}
