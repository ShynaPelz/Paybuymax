import { MapPin, PhoneIncoming, Mail } from "lucide-react";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";

const usefulLeft = [
  { label: "Home", href: "/home" },
  { label: "About Us", href: "/about" },
  { label: "Pricing Plan", href: "#pricing" },
  { label: "FAQ", href: "/faq" },
];

const usefulRight = [
  { label: "Learn", href: "/learn" },
  { label: "Contact", href: "/contact" },
  { label: "Company", href: "#company" },
  { label: "Blog", href: "#blog" },
];

const legal = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms & Condition", href: "#" },
  { label: "Anti-Money Laundering", href: "#" },
];

const socials = [
  { name: "Facebook", icon: FaFacebookF, href: "#" },
  { name: "Twitter", icon: FaTwitter, href: "#" },
  { name: "LinkedIn", icon: FaLinkedinIn, href: "#" },
  { name: "Instagram", icon: FaInstagram, href: "#" },
];

const headingCls = "text-base font-semibold text-white";
const linkCls = "text-xs text-white/90 transition-opacity hover:opacity-70";

// a list of links with the » arrow in front
const ArrowLinks = ({ items }) => (
  <ul className="space-y-4">
    {items.map((l) => (
      <li key={l.label}>
        <a href={l.href} className={`flex items-center gap-2 ${linkCls}`}>
          <span className="text-sm leading-none">»</span>
          {l.label}
        </a>
      </li>
    ))}
  </ul>
);

const Footer = () => {
  return (

    // cream behind the wave, so the curve shows against the section above
    <footer data-aos="fade-up" className="bg-[#FFFAF8] pt-10 md:pt-20">

      {/* wavy top edge */}
      <svg viewBox="0 0 818 128" preserveAspectRatio="none" className="block h-16 w-full text-[#434A51] md:h-28"
      aria-hidden="true">
        <path fill="currentColor"
        d="M0 4.0 C6.8 5.7 27.3 9.0 41 14.0 C54.7 19.0 68.3 26.2 82 33.9 C95.7 41.6 109.3 51.6 123 60.0 C136.7 68.4 150.3 77.2 164 84.3 C177.7 91.4 191.3 97.9 205 102.8 C218.7 107.7 232.3 111.6 246 113.7 C259.7 115.8 273.3 116.6 287 115.6 C300.7 114.6 314.3 111.8 328 107.5 C341.7 103.2 355.3 96.6 369 90.0 C382.7 83.4 396.3 74.6 410 68.1 C423.7 61.6 437.3 55.0 451 51.0 C464.7 47.0 478.3 44.8 492 43.9 C505.7 43.0 519.3 44.0 533 45.8 C546.7 47.5 560.3 50.9 574 54.4 C587.7 57.9 601.3 62.4 615 66.7 C628.7 71.0 642.3 75.7 656 80.0 C669.7 84.3 683.3 88.9 697 92.3 C710.7 95.7 724.3 98.8 738 100.4 C751.7 102.0 765.7 102.0 779 101.8 C792.3 101.6 811.5 99.5 818 99.0 L818 128 L0 128 Z"
        />
      </svg>

      {/* dark body */}
      <div className="bg-[#434A51] px-5 pb-8 pt-6 md:px-10 lg:px-24">
        <div className="grid gap-10 md:gap-20 sm:grid-cols-2 lg:grid-cols-[1.3fr_1.3fr_1.3fr_1fr]">

          {/* Signup Now */}
          <div>
            <h3 className={headingCls}>
              Signup Now
            </h3>
            <p className="mt-5 md:mt-8 text-xs text-white/90">
              Signup now to get N500 bonus
            </p>
            <a href="#signup" className="mt-6 inline-block rounded-lg bg-white px-7 py-2.5 text-xs font-bold 
            text-[#F24405] shadow-md transition hover:scale-95 active:scale-90">
              Register
            </a>

            <div className="mt-6 flex gap-3">
              {socials.map(({ name, icon: Icon, href }) => (
                <a key={name} href={href} aria-label={name} className="flex h-6 w-6 items-center justify-center 
                rounded-full bg-white text-[#F24405] transition hover:scale-110">
                  <Icon size={11} />
                </a>
              ))}
            </div>
          </div>

          {/* Useful Links (two columns) */}
          <div>
            <h3 className={headingCls}>
              Useful Links
            </h3>
            <div className="mt-5 md:mt-8 flex space-x-6">
              <ArrowLinks items={usefulLeft} />
              <ArrowLinks items={usefulRight} />
            </div>
          </div>

          {/* Contacts */}
          <div>
            <h3 className={headingCls}>
              Contacts
            </h3>
            <ul className="mt-5 md:mt-8 space-y-3 text-xs text-white/90">
              <li className="flex items-start gap-1">
                <MapPin size={16} className="mt-0.5 shrink-0" />
                <span className="leading-relaxed">
                  Plot 11, Ogbolu Onwuka,
                  <br />
                  Amuwo Odofin GRA, Lagos
                </span>
              </li>
              <li className="flex items-start gap-3">
                <PhoneIncoming size={16} className="mt-0.5 shrink-0" />
                <span className="leading-relaxed">
                  +234 122 9389 228
                  <br />
                  +234 092 4544 253
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="shrink-0" />
                <a href="mailto:info@paybuymax.com" className="hover:opacity-70">
                  info@paybuymax.com
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className={headingCls}>
              Legal
            </h3>
            <ul className="mt-3 md:mt-8 space-y-2">
              {legal.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className={linkCls}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* divider + copyright */}
      <div className="bg-[#434A51] border-t border-[#A1A4A8] py-5 text-center">
          <p className="text-[10px] text-white/90">
            (c) Copyright Paybuymax 2022. All rights reserved.
          </p>
      </div>
    </footer>
  );
};

export default Footer;