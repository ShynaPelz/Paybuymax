import { FaGooglePlay, FaApple } from "react-icons/fa";
 
const phones = [
    {
      src: "/Home-6_img-1.png", // left phone
      alt: "Paybuymax app welcome screen",
      position: "left-[3%]",
    },
    {
      src: "/Home-6_img-2.png", // right phone
      alt: "Paybuymax app sign up screen",
      position: "right-[3%]",
    },
  ];

  const stores = [
    {
      small: "Get it on",
      name: "Google Play",
      icon: FaGooglePlay,
      iconColor: "text-[#01875F]",
      href: "#",
    },
    {
      small: "Download on the",
      name: "App Store",
      icon: FaApple,
      iconColor: "text-black",
      href: "#",
    },
  ];


const Home6 = () => {
  return ( 
    <section className="relative overflow-hidden bg-[#FFE4DA] px-5 py-12 md:min-h-[18rem] lg:min-h-[19rem] 
    xl:min-h-[24rem]  md:py-14">

      {/* phones: hidden on small screens, peeking up from the bottom on md and up */}
      {phones.map((phone) => (
        <img key={phone.src} src={phone.src} alt={phone.alt} className={`absolute top-[9%] hidden w-[27%] 
        max-w-[360px] lg:block ${phone.position}`} />
      ))}

      {/* centre: heading + store buttons */}
      <div className="relative z-10 mx-auto max-w-md text-center">
        <h2 data-aos="fade-up" data-aos-delay="100" className="text-xl font-semibold leading-snug text-[#4A4A4A] 
        md:text-2xl">
          Download Our Mobile App For A Whole New Experience!
        </h2>

        <div data-aos="fade-up" data-aos-delay="200" className="mt-5 md:mt-10 lg:mt-14 flex flex-wrap items-center 
        justify-center gap-3">
          {stores.map(({ small, name, icon: Icon, iconColor, href }) => (
            <a key={name} href={href} className="flex items-center gap-2.5 rounded-lg bg-white px-4 py-2.5 
            shadow-sm transition hover:scale-95 active:scale-90">
              <Icon size={33} className={iconColor} />
              <span className="text-left leading-tight">
                <span className="block text-[11px] text-[#000000]">
                  {small}
                </span>
                <span className="block text-sm font-semibold text-gray-900">
                  {name}
                </span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
 
export default Home6;