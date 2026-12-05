import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Inside the Farmhouse Cookie | Cookie Dojo',
  description: 'How Cookie Dojo makes its Farmhouse Triple Chocolate Chunk Cookie with browned butter, Italian flour, and three kinds of chocolate.',
};

export default function FarmhouseCookiePage() {
  return (
    <article className="bg-cream-light">
      <div className="mx-auto max-w-5xl px-6 py-14 md:py-20">
        <Link href="/menu" className="text-sm font-medium text-espresso underline underline-offset-4">Back to the menu</Link>
        <div className="mt-8 grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <p className="eyebrow mb-3">From the Dojo</p>
            <h1 className="font-serif text-4xl leading-tight text-espresso md:text-6xl">Inside the Farmhouse Cookie</h1>
            <p className="mt-5 text-lg leading-relaxed text-espresso/80">My Farmhouse Triple Chocolate Chunk Cookie starts with butter browning on the stove. By the time I fold in the chocolate, the dough already smells a little like toasted nuts. Here’s what goes into each batch.</p>
          </div>
          <Image src="/images/photo-4932.webp" width={1206} height={1585} sizes="(min-width: 768px) 45vw, 100vw" alt="Cookie Dojo chocolate chunk cookies alongside chocolate-covered pretzels" className="max-h-[33rem] w-full rounded-lg object-cover" priority />
        </div>
        <div className="mt-14 grid gap-8 md:grid-cols-2 md:items-center">
          <Image src="/images/photo-4934.webp" width={1206} height={1575} sizes="(min-width: 768px) 45vw, 100vw" alt="A closer look at the chocolate chunks and golden edges of the Farmhouse cookies" className="order-last max-h-[34rem] w-full rounded-lg object-cover md:order-first" />
          <div className="space-y-6 text-espresso/80">
            <section>
              <h2 className="font-serif text-2xl text-espresso mb-2">Brown butter, toasted bits and all</h2>
              <p>I brown the butter until the milk solids turn golden, then scrape those little toasted bits into the bowl. They give the cookie its warm, nutty flavor. I let the butter cool before mixing the dough by hand.</p>
            </section>
            <section>
              <h2 className="font-serif text-2xl text-espresso mb-2">The Italian flour I use</h2>
              <p>I use Manitaly Tipo 0 flour imported from Italy. I chose it for the texture I like in a big cookie: a center that holds together when you break it in half, with just a little chew.</p>
            </section>
            <section>
              <h2 className="font-serif text-2xl text-espresso mb-2">Three kinds of chocolate</h2>
              <p>I fold dark, semisweet, and milk chocolate into the dough. The dark chocolate gives it depth, the milk chocolate adds a creamy sweetness, and the semisweet brings the two together. You get a slightly different bite depending on which chunk you find.</p>
            </section>
            <p>I weigh each scoop by hand and chill the dough for 18–24 hours before baking. That overnight rest is part of every batch.</p>
          </div>
        </div>
        <div className="mt-12 flex flex-wrap gap-4 border-t border-espresso/15 pt-8">
          <Link href="/menu" className="btn-secondary">See cookie pricing</Link>
          <Link href="/quote" className="btn-primary">Request a Quote</Link>
        </div>
      </div>
    </article>
  );
}
