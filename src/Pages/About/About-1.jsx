import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

const About1 = () => {

const orb = {
    src: "/Home-1_img-1.png", // the big glowing bitcoin circle
    alt: "Glowing bitcoin",
  };

  // the 4 small coin bubbles: each sits centred on the ring at top / left / right / bottom
  const bubbles = [
    { src: "/Home-1_img-3.png", position: "left-1/2 top-0 -translate-x-1/2 -translate-y-1/2" },
    { src: "/Home-1_img-3.png", position: "left-0 top-1/2 -translate-x-1/2 -translate-y-1/2" },
    { src: "/Home-1_img-3.png", position: "right-0 top-1/2 translate-x-1/2 -translate-y-1/2" },
    { src: "/Home-1_img-3.png", position: "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2" },
  ];

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      offset: 100,
    });
  }, []);

  return (
    <section className="relative flex min-h-52 items-center overflow-hidden pt-20 pb-12 md:pb-5">
      
      {/* ---------- background (identical to the navbar's, so they join seamlessly) ---------- */}
      <div className="absolute inset-0 hidden min-h-screen
      bg-linear-to-br from-[#FFF5F2] via-[#FFF2EA] to-[#FEE9BF] lg:block" />
      <div className="split-edge absolute inset-0 min-h-screen 
      bg-linear-to-br from-[#F34B0F] to-[#F24405]" />
 
      {/* ---------- content ---------- */}
      <div className="relative z-10 m-auto grid w-full max-w-7xl items-center md:grid-cols-2 gap-7
      md:gap-14 px-5 md:px-10 lg:px-16">

        {/* left: text */}
        <div data-aos="zoom-in" data-aos-delay="100" className="order-2 md:order-1">
          <h1 className="text-2xl font-bold leading-tight text-white md:text-4xl 
          text-center">
            About US
          </h1>
 
          <p className="mt-5 text-sm text-white/90 md:text-base text-center">
            We trade cryptocurrency, gift cards and electronic assets.
          </p>
        </div>
 
        {/* right: bitcoin visual */}
        <div data-aos="zoom-in" data-aos-delay="200" className="order-1 flex md:order-2 lg:ms-30 xl:ms-60">
          <div className="mx-auto w-full max-w-sm p-[8.5%]">

            {/* square box = the dashed ring; every layer is centred inside it */}
            <div className="relative aspect-square w-full">
              
              {/* layer 1: dashed orange ring (its own element, nothing attached) */}
              <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
                <circle cx="50" cy="50" r="49" fill="none" stroke="#F24405" strokeWidth="1.4" 
                strokeDasharray="15 10"/>
              </svg>

              {/* layer 2: the big orb, about 90% of the ring */}
              <img src={orb.src} alt={orb.alt} className="absolute inset-[4.75%] h-[90.5%] w-[90.5%] 
              rounded-full object-cover"/>

              {/* layer 3: four separate coin bubbles on top of the ring */}
              {bubbles.map((bubble, i) => (
                <img key={i} src={bubble.src} alt="logo" aria-hidden="true" className={`absolute 
                aspect-square w-[19%] object-contain ${bubble.position}`} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
 
export default About1;
 
