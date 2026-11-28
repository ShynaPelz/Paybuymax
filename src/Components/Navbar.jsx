import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
 
const links = [
  { label: "Home", to: "/home" },
  { label: "Contact", to: "/contact" },
  { label: "About US", to: "/about" },
];
 
const languages = ["EN", "FR"];
 
const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState("EN");
  const headerRef = useRef(null);

  // close the mobile menu when you click/tap anywhere outside the navbar
  useEffect(() => {
    if (!open) return; // only listen while the menu is open

    const handleOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("touchstart", handleOutside);

    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("touchstart", handleOutside);
    };
  }, [open]);
 
  const linkCls = "text-sm font-medium text-white transition-opacity hover:opacity-80";
 
  return (
    <header ref={headerRef} className="fixed top-0 left-0 z-50 w-full">

      {/* ---------- background ---------- */}
      <div className="absolute inset-0 overflow-hidden">

        {/* cream layer (desktop only) */}
        <div className="absolute left-0 top-0 hidden h-screen w-full bg-linear-to-br from-[#FFF5F2] via-[#FFF2EA]
        to-[#FEE9BF] lg:block" />

        {/* orange layer with the slanted edge */}
        <div className="absolute left-0 top-0 h-screen w-full bg-linear-to-br from-[#F34B0F] to-[#F24405] 
        lg:[clip-path:polygon(0_0,69%_0,calc(69%_-_78vh)_300vh,0_300vh)]" />
      </div>
 
      {/* ---------- bar content ---------- */}
      <nav className="relative z-10 flex items-center justify-between px-5 py-4 md:px-10 lg:px-24">

        {/* logo */}
        <Link to="/home" className="flex items-center gap-2">
          <img src="/Logo.png" alt="logo" className="w-32 md:w-36" />
        </Link>
 
        {/* desktop links */}
        <div className="hidden items-center gap-8 lg:flex">
          <Link to="/home" className={linkCls}>
            Home
          </Link>
 
          {/* Learn dropdown (opens on hover) */}
          <div className="group relative">
            <Link to="/learn" className={`${linkCls} flex items-center gap-1`}>
              Learn
              <ChevronDown size={14} className="transition-transform group-hover:rotate-180" />
            </Link>
          </div>
 
          {links.slice(1).map((l) => (
            <Link key={l.label} to={l.to} className={linkCls}>
              {l.label}
            </Link>
          ))}

          <div className="group relative">
            <Link to="/faq" className={`${linkCls} flex items-center gap-1 lg:text-gray-700 xl:text-white`}>
              Faq
            </Link>
          </div>
        </div>
 
        {/* language dropdown, sits on the cream side (desktop) */}
        <div className="group relative hidden lg:block">
          <button className="flex items-center gap-1 text-sm font-medium text-gray-800">
            {lang}
            <ChevronDown size={14} className="transition-transform group-hover:rotate-180" />
          </button>
          <ul className="invisible absolute right-0 top-full mt-3 w-20 rounded-xl bg-white p-2 opacity-0 shadow-lg 
          transition-all duration-200 group-hover:visible group-hover:opacity-100">
            {languages.map((l) => (
              <li key={l}>
                <button onClick={() => setLang(l)} className={`w-full rounded-lg px-3 py-2 text-left text-sm 
                hover:bg-orange-50 ${
                    lang === l ? "font-semibold text-[#F24405]" : "text-gray-700"
                }`}>
                  {l}
                </button>
              </li>
            ))}
          </ul>
        </div>
 
        {/* hamburger (phones + iPad) */}
        <button onClick={() => setOpen(!open)} className="text-white lg:hidden" aria-label="Toggle menu"
        aria-expanded={open}>
          {open ? <X size={30} /> : <Menu size={30} />}
        </button>
      </nav>
 
      {/* ---------- mobile menu ---------- */}
      <div className={`relative z-10 overflow-hidden bg-[#F24405] transition-all duration-300 ease-in-out lg:hidden ${
          open ? "max-h-[32rem] opacity-100" : "max-h-0 opacity-0"
        }`}>
        <ul className="flex flex-col px-5 pb-6 md:px-10">
          <li>
            <Link to="/home" onClick={() => { setOpen(false); window.scrollTo(0, 0); }} className="block py-3 text-base
            font-medium text-white">
              Home
            </Link>
          </li>
 
          {/* Learn items listed directly on mobile */}
          <li className="py-3">
            <Link to="/learn" onClick={() => { setOpen(false); window.scrollTo(0, 0);}} className="text-base font-medium
            text-white">
              Learn
            </Link>
          </li>
 
          {links.slice(1).map((l) => (
            <li key={l.label}>
              <Link to={l.to} onClick={() => { setOpen(false); window.scrollTo(0, 0); }} className="block py-3 text-base
              font-medium text-white">
                {l.label}
              </Link>
            </li>
          ))}
 
          <div className="group relative py-3">
            <Link to="/faq" onClick={() => { setOpen(false); window.scrollTo(0, 0); }} className={`${linkCls} flex 
            items-center gap-1 lg:text-gray-700 xl:text-white`}>
              Faq
            </Link>
          </div>
          
          {/* language picker */}
          <li className="mt-3 flex gap-3">
            {languages.map((l) => (
              <button key={l} onClick={() => setLang(l)} className={`rounded-full px-4 py-1.5 text-sm font-medium ${
                  lang === l ? "bg-white text-[#F24405]" : "bg-white/20 text-white"
              }`}>
                {l}
              </button>
            ))}
          </li>
        </ul>
      </div>
    </header>
  );
};
 
export default Navbar;