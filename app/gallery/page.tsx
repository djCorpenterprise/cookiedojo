import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gallery | Cookie Dojo',
  description: 'Browse Cookie Dojo custom treat creations. St. Johns County, FL.',
};

const galleryImages = [
  { src: '/images/edible-image-cakesicles.jpg', alt: 'Pink floral cakesicles with personalized edible image photo frames', label: 'Personalized Photo Cakesicles' },
  { src: '/images/graduation-rk-pops.jpg', alt: 'Graduation rice krispy treat pops with edible images and ribbons', label: 'Graduation Rice Krispy Treats' },
  { src: '/images/floral-oreos.jpg', alt: 'Floral design dipped Oreos with edible flower images', label: 'Floral Oreos' },
  { src: '/images/corporate-oreos.jpg', alt: 'Custom dipped Oreos in red and black corporate colors', label: 'Corporate Dipped Oreos' },
  { src: '/images/graduation-rk-bars.jpg', alt: 'Graduation rice krispy bars in school colors with edible image frames', label: 'Graduation Rice Krispy Bars' },
];

const testimonials = [
  { quote: "Betty went above and beyond for my daughter’s graduation party. The custom edible image cakesicles were stunning and every guest asked where we got them. We will absolutely order again.", name: 'Sarah M.', occasion: 'Graduation Party' },
  { quote: 'We ordered Cookie Dojo treats for our company appreciation event and the logo-branded Oreos were a huge hit. The design approval process made it so easy — we knew exactly what to expect.', name: 'Jennifer R.', occasion: 'Corporate Event' },
  { quote: 'The floral cakesicles for my wedding shower were absolutely beautiful. Betty matched our exact color palette and the presentation was perfect. Highly recommend.', name: 'Ashley T.', occasion: 'Bridal Shower' },
];

export default function GalleryPage() {
  return (
    <>
      <section className="bg-cream-light pt-16 md:pt-24 pb-12">
        <div className="max-w-content mx-auto px-6 md:px-10 text-center">
          <p className="eyebrow mb-4">Our Work</p>
          <h1 className="font-serif text-5xl md:text-6xl text-espresso">Gallery</h1>
          <div className="divider-ornament mt-6"><div className="diamond" /></div>
          <p className="mt-6 max-w-xl mx-auto text-espresso/70 leading-relaxed">
            A look at recent creations from Cookie Dojo. Every treat is handcrafted and custom designed for the occasion.
          </p>
        </div>
      </section>

      <section className="bg-cream py-16 md:py-20">
        <div className="max-w-content mx-auto px-6 md:px-10">
          <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
            {galleryImages.map((img, i) => (
              <div key={i} className="group relative break-inside-avoid overflow-hidden bg-cream-dark">
                <Image src={img.src} alt={img.alt} width={600} height={600} className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-espresso/0 group-hover:bg-espresso/30 transition-colors duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-cream-light text-xs font-medium tracking-wide">{img.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream-light py-20 md:py-28">
        <div className="max-w-content mx-auto px-6 md:px-10">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="eyebrow mb-4">Client Love</p>
            <h2 className="font-serif text-4xl md:text-5xl text-espresso leading-tight">What our customers say.</h2>
            <div className="divider-ornament mt-6"><div className="diamond" /></div>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-cream border border-espresso/10 p-8 flex flex-col">
                <span className="text-rose font-serif text-4xl leading-none mb-4">&ldquo;</span>
                <p className="text-espresso/80 leading-relaxed flex-1 italic">{t.quote}</p>
                <div className="mt-6 pt-6 border-t border-espresso/10">
                  <p className="font-serif text-espresso text-lg">{t.name}</p>
                  <p className="eyebrow mt-1">{t.occasion}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-espresso text-cream-light py-20">
        <div className="max-w-content mx-auto px-6 md:px-10 text-center">
          <h2 className="font-serif text-4xl md:text-5xl leading-tight">Ready to create something beautiful?</h2>
          <p className="mt-6 text-cream/75 max-w-xl mx-auto">Tell us about your event and we will put together a custom quote.</p>
          <div className="mt-10">
            <Link href="/quote" className="inline-flex items-center justify-center px-8 py-4 bg-cream-light text-espresso font-medium tracking-wider uppercase text-sm hover:bg-rose hover:text-cream-light transition-colors">
              Request a Quote
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
