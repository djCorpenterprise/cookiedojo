import Link from 'next/link';
import { boxes, packages, treats, upgrades } from '@/lib/pricing';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Menu | Cookie Dojo',
  description:
    'Cookie Dojo boutique treat pricing — party packages, dipped treat sets, candy sushi trays, cakesicles, and custom upgrades. St. Johns County, FL 32259.',
};

export default function MenuPage() {
  return (
    <>
      <section className="bg-cream-light pt-16 md:pt-24 pb-12">
        <div className="max-w-content mx-auto px-6 md:px-10 text-center">
          <p className="eyebrow mb-4">Our Menu</p>
          <h1 className="font-serif text-5xl md:text-6xl text-espresso">
            Party Packages &amp; Pricing
          </h1>
          <div className="divider-ornament mt-6">
            <div className="diamond" />
          </div>
          <p className="mt-6 max-w-xl mx-auto text-espresso/70 leading-relaxed">
            Final pricing may vary for custom design requests, specialty
            packaging, or rush turnaround. Local pickup available by appointment
            in St. Johns County, FL 32259. Ready to order? Request a quote below.
          </p>
        </div>
      </section>

      <section className="bg-cream py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-8 space-y-14">
          <section aria-labelledby="a-la-carte">
            <h2 id="a-la-carte" className="font-serif text-3xl text-espresso mb-4">À la carte treats</h2>
            <table className="w-full border-collapse bg-cream-light text-espresso text-xs sm:text-base">
              <thead className="bg-cream-dark text-left">
                <tr>
                  <th scope="col" className="p-2 sm:p-4">Treat</th>
                  <th scope="col" className="p-2 sm:p-4">Each</th>
                  <th scope="col" className="p-2 sm:p-4">Half dozen</th>
                  <th scope="col" className="p-2 sm:p-4">Dozen</th>
                </tr>
              </thead>
              <tbody>
                {treats.map(treat => (
                  <tr key={treat.name} className="border-b border-espresso/15">
                    <th scope="row" className="p-2 sm:p-4 text-left font-medium">{treat.name === treats[0].name ? (
                      <Link href="/farmhouse-cookie" className="underline underline-offset-4">{treat.name}</Link>
                    ) : treat.name}</th>
                    <td className="p-2 sm:p-4 whitespace-nowrap">{treat.each}</td>
                    <td className="p-2 sm:p-4 whitespace-nowrap">{treat.half}</td>
                    <td className="p-2 sm:p-4 whitespace-nowrap">{treat.dozen}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
          <section aria-labelledby="party-packages">
            <h2 id="party-packages" className="font-serif text-3xl text-espresso mb-3">Party packages</h2>
            <p className="text-espresso/75 mb-5">Each package includes a coordinated color palette, basic drizzle, standard sprinkles and one or two simple design elements.</p>
            <div className="grid gap-4 md:grid-cols-3">
              {packages.map(item => (
                <article key={item.name} className="border border-espresso/15 bg-cream-light p-5">
                  <h3 className="font-serif text-2xl text-espresso">{item.name}</h3>
                  <p className="my-2 font-medium text-espresso">{item.price} · {item.count} treats</p>
                  <p className="text-sm leading-relaxed text-espresso/75">{item.description}</p>
                </article>
              ))}
            </div>
          </section>
          <section aria-labelledby="boxes-and-trays">
            <h2 id="boxes-and-trays" className="font-serif text-3xl text-espresso mb-4">Boxes &amp; trays</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {boxes.map(item => (
                <article key={item.name} className="border border-espresso/15 bg-cream-light p-5">
                  <h3 className="font-serif text-2xl text-espresso">{item.name}</h3>
                  <p className="my-2 font-medium text-espresso">{item.price}</p>
                  <p className="text-sm leading-relaxed text-espresso/75">{item.description}</p>
                </article>
              ))}
            </div>
          </section>
          <section aria-labelledby="customization">
            <h2 id="customization" className="font-serif text-3xl text-espresso mb-4">Wrapping &amp; customization</h2>
            <dl className="divide-y divide-espresso/15 bg-cream-light">
              {upgrades.map(item => (
                <div key={item.name} className="p-4 sm:p-5">
                  <dt className="flex flex-wrap justify-between gap-x-4 gap-y-1 font-medium text-espresso">
                    <span>{item.name}</span><span>{item.price}</span>
                  </dt>
                  <dd className="mt-1 text-sm text-espresso/75">{item.description}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section aria-labelledby="ordering-and-pickup">
            <h2 id="ordering-and-pickup" className="font-serif text-3xl text-espresso mb-3">Ordering &amp; pickup</h2>
            <p className="text-espresso/75 leading-relaxed">
              Two weeks’ notice is recommended. A 50% deposit reserves your order.
              The balance is due at pickup in St. Johns, FL 32259. Prices are subject to change.
            </p>
          </section>
        </div>
      </section>

      <section className="bg-espresso text-cream-light py-20">
        <div className="max-w-content mx-auto px-6 md:px-10 text-center">
          <h2 className="font-serif text-4xl md:text-5xl leading-tight">
            Ready to place an order?
          </h2>
          <p className="mt-4 text-cream/75 max-w-xl mx-auto">
            Tell us what you are thinking and we will send a full quote.
          </p>
          <div className="mt-8">
            <Link
              href="/quote"
              className="inline-flex items-center justify-center px-8 py-4 bg-cream-light text-espresso font-medium tracking-wider uppercase text-sm hover:bg-rose hover:text-cream-light transition-colors"
            >
              Request a Quote
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
