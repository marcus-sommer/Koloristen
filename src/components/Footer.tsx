import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-[#E2DDD8] bg-[#F9F6F1] mt-24">
      <div className="max-w-6xl mx-auto px-6 lg:px-12 py-14 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Brand */}
        <div>
          <p className="font-serif text-lg tracking-[0.15em] uppercase text-[#1C1C1C] mb-3">
            Koloristen
          </p>
          <p className="font-sans text-xs text-[#8C8680] leading-relaxed">
            Original paintings by Anne Luise Skovmand.
            <br />
            Sønderborg, Denmark.
          </p>
        </div>

        {/* Navigate */}
        <div>
          <p className="font-sans text-[10px] tracking-[0.25em] uppercase text-[#8C8680] mb-4">
            Navigate
          </p>
          <ul className="flex flex-col gap-2.5">
            {[
              { href: "/works", label: "Works" },
              { href: "/inspiration", label: "Inspiration" },
              { href: "/about", label: "About Me" },
            ].map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="font-sans text-xs text-[#1C1C1C] tracking-[0.1em] uppercase hover:text-[#8C8680] transition-colors duration-300"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <p className="font-sans text-[10px] tracking-[0.25em] uppercase text-[#8C8680] mb-4">
            Contact
          </p>
          <ul className="flex flex-col gap-2.5">
            <li>
              <a
                href="mailto:boddelunde@gmail.com"
                className="font-sans text-xs text-[#1C1C1C] hover:text-[#8C8680] transition-colors duration-300"
              >
                boddelunde@gmail.com
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/koloristen/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans text-xs text-[#1C1C1C] tracking-[0.05em] hover:text-[#8C8680] transition-colors duration-300"
              >
                Instagram ↗
              </a>
            </li>
            <li>
              <a
                href="https://dk.pinterest.com/boddelunde/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans text-xs text-[#1C1C1C] tracking-[0.05em] hover:text-[#8C8680] transition-colors duration-300"
              >
                Pinterest ↗
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#E2DDD8] px-6 lg:px-12 py-5">
        <p className="max-w-6xl mx-auto font-sans text-[10px] text-[#8C8680] tracking-[0.15em] uppercase">
          © {new Date().getFullYear()} Anne Luise Skovmand — All rights reserved
        </p>
      </div>
    </footer>
  );
}
