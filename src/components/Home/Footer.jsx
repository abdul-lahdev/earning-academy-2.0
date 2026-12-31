import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

// Section links start with "/" so they also work from other pages.
// TODO: add Privacy Policy and Terms here once those pages exist.
const links = [
  { name: "About", href: "/about" },
  { name: "Training Tracks", href: "/#training-tracks" },
  { name: "Learning Experience", href: "/#learning-experience" },
  { name: "Career Pathways", href: "/#career-pathways" },
  { name: "Contact / Admissions", href: "/contact" },
];

const contacts = [
  { icon: Phone, text: "+92 343 2881398", href: "tel:+923432881398" },
  {
    icon: Mail,
    text: "academy@jetnetix.com",
    href: "mailto:academy@jetnetix.com",
  },
  {
    icon: MapPin,
    text: "A-31, Block 5, Gulshan e Iqbal",
    href: "https://maps.app.goo.gl/59XzW29NTfxrMdrb9",
  },
];

// Official accounts only, e.g. { name: "Instagram", href: "https://..." }.
// The "Follow us" row appears as soon as one is added.
const socials = [];

const linkClass =
  "text-[16px] font-semibold text-[#0f1424] hover:text-[#f41f11] transition-colors duration-200";

export default function Footer() {
  return (
    <footer className="bg-[#f5f5f4] border-t border-slate-200">
      <div className="w-[92%] md:w-[90%] mx-auto pt-16 lg:pt-20 pb-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1.2fr] gap-x-10 gap-y-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-block">
              <Image
                src="/logo/earning-academy-logo-2.webp"
                alt="The Earning Academy home"
                width={1000}
                height={427}
                className="h-16 sm:h-20 w-auto"
              />
            </Link>
            <p className="mt-6 text-[30px] sm:text-[40px] font-black text-[#0f1424] tracking-[-0.03em] leading-[1.1]">
              The Earning Academy <span className="text-[#f41f11]">2.0</span>
            </p>
            <p className="mt-3 text-[17px] font-semibold text-[#0f1424]">
              Established in 2015
            </p>
            <p className="mt-1.5 text-[16px] text-slate-600 leading-relaxed">
              Powered by Jetnetix Solutions | AI &amp; Software Company
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="text-[16px] font-black text-[#f41f11] mb-5">
              Explore
            </h2>
            <ul className="space-y-3.5">
              {links.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className={linkClass}>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-[16px] font-black text-[#f41f11] mb-5">
              Contact
            </h2>
            <ul className="space-y-3.5">
              {contacts.map(({ icon: Icon, text, href }) => (
                <li key={text}>
                  <a
                    href={href}
                    {...(href.startsWith("http") && {
                      target: "_blank",
                      rel: "noopener noreferrer",
                    })}
                    className={`inline-flex items-start gap-3 ${linkClass}`}
                  >
                    <Icon className="w-5 h-5 mt-0.5 shrink-0 text-slate-500" />
                    {text}
                  </a>
                </li>
              ))}
            </ul>

            {socials.length > 0 && (
              <>
                <h2 className="text-[16px] font-black text-[#f41f11] mt-8 mb-4">
                  Follow us
                </h2>
                <ul className="flex flex-wrap gap-x-5 gap-y-3">
                  {socials.map((social) => (
                    <li key={social.name}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={linkClass}
                      >
                        {social.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>

        {/* Right padding keeps this clear of the floating chat button */}
        <div className="mt-14 lg:mt-16 border-t border-slate-300 pt-6 pr-16 flex flex-col sm:flex-row sm:items-center gap-x-8 gap-y-2 text-[14px] text-slate-600">
          <p className="font-semibold text-[#0f1424]">Karachi, Pakistan</p>
          <p>© 2015–2026 The Earning Academy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
