import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-espresso text-cream-light mt-24">
      <div className="max-w-content mx-auto px-6 md:px-10 py-16">
        <div className="grid md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <Image src="/images/cookie-dojo-logo.png" alt="Cookie Dojo logo" width={44} height={44} className="rounded-full" />
              <span className="font-serif text-2xl tracking-wide">
                Cookie Dojo
              </span>
            </div>
            <p className="text-cream/70 max-w-sm leading-relaxed">
              Boutique custom treats, corporate gifting, and personalized
              edible image desserts. St. Johns County, FL 32259.
            </p>
            <p className="mt-3 text-sm text-cream/60">
              Local pickup available by appointment.
            </p>
            <div className="mt-5 flex gap-4">
              <a
                href="https://www.facebook.com/cookiedojo"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream/60 hover:text-sage-light transition-colors"
                aria-label="Cookie Dojo on Facebook"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
            </div>
            <div className="mt-5">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-sage-light mb-3">
                Custom Treats For
              </p>
              <ul className="text-sm text-cream/60 space-y-1">
                <li>Graduations</li>
                <li>Corporate Events</li>
                <li>Weddings</li>
                <li>Birthdays</li>
                <li>Special Celebrations</li>
              </ul>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-sage-light mb-4">
              Explore
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/menu" className="hover:text-sage-light transition-colors">
                  Menu
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-sage-light transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/corporate" className="hover:text-sage-light transition-colors">
                  Corporate Services
                </Link>
              </li>
              <li>
                <Link href="/quote" className="hover:text-sage-light transition-colors">
                  Request Quote
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-sage-light transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-sage-light transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-sage-light mb-4">
              Get in Touch
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="mailto:cookiedojojax@gmail.com"
                  className="hover:text-sage-light transition-colors"
                >
                  cookiedojojax@gmail.com
                </a>
              </li>
              <li className="text-cream/70">St. Johns County, FL 32259</li>
              <li className="text-cream/70">Local pickup by appointment</li>
              <li className="mt-4">
                <Link
                  href="/quote"
                  className="inline-flex items-center justify-center px-5 py-2.5 bg-cream-light text-espresso text-xs font-medium tracking-wider uppercase hover:bg-rose hover:text-cream-light transition-colors"
                >
                  Request a Quote
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-cream/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <p className="text-xs text-cream/50">
            &copy; {new Date().getFullYear()} Cookie Dojo. All rights reserved.
          </p>
          <p className="text-xs text-cream/50">
            Site by{' '}
            <a
              href="https://coastaldigital.co"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sage-light transition-colors"
            >
              Coastal Digital
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
