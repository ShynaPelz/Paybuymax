import { BookmarkCheck } from "lucide-react";

const photos = [
  {
    src: "/About-4_img-2.png", // top-left: bitcoin coin over charts
    alt: "Bitcoin coin on a trading chart",
    position: "left-[25.7%] top-[13.1%] h-[38.5%] w-[25.2%]",
  },
  {
    src: "/About-4_img-4.png", // bottom-left: bitcoin coins on a table
    alt: "Bitcoin coins on a table",
    position: "left-[25.7%] top-[56.5%] h-[38.5%] w-[25.2%]",
  },
  {
    src: "/About-4_img-5.png", // right: typing on a laptop with charts
    alt: "Trading on a laptop",
    position: "left-[54.6%] top-[30.4%] h-[53.8%] w-[37.9%]",
  },
];


const About4 = () => {
    
  const benefits = [
    { text: "Instant funding of account on request" },
    { text: "We have more than enough Bitcoin to go around" },
    { text: "Bonus And Incentives" },
    { text: "Fast payment is assured" },
    {
      text: "Remaining highly Liquidated by keeping our business diversified by trading Forex, Real estate, Purchasing Bonds and proffering Lending Services",
      full: true,
    },
  ];

  const blocks = [

    // orange square, left
    { color: "bg-[#F24405]", position: "left-[3.2%] top-[44.7%] h-[19%] w-[18.7%]" },

    // yellow rectangle, top right
    { color: "bg-[#FFCC29]", position: "left-[54.9%] top-[7.4%] h-[19%] w-[25%]" },
  ];

  return ( 
    <section className="bg-[#FFFAF8] grid md:grid-cols-2 items-center gap-10 xl:gap-64 pt-16 px-5
    md:px-10 lg:px-24 overflow-hidden">
        <div data-aos="fade-left" data-aos-delay="100" className="order-2 md:order-1">
          <h1 className="text-xs font-medium uppercase tracking-wide text-[#F24405]">
              WHY TRADE WITH US 
          </h1>
          <h2 className="text-xl text-[#4A4A4A] font-semibold pt-1 pb-4">
              Best Trading Experience
          </h2>
          <p className="text-sm text-[#595959]">
              As we strive to establish our company as the best name in the cryptocurrency
                market we adopt Integrity, passion and professionalism as our watchword.
          </p>
          <p className="text-sm pt-6 md:pt-3 lg:pt-6 text-[#595959]">
              This concurrently implies;
          </p>
          <ul className="grid max-w-xl grid-cols-1 mt-5 md:mt-3 lg:mt-5 gap-x-8 gap-y-5 sm:grid-cols-2">
            {benefits.map((item) => (
              <li key={item.text} className={`flex items-center gap-3 ${item.full ? "sm:col-span-2" : ""}`}>
                <BookmarkCheck size={22} strokeWidth={1.25} className="mt-0.5 shrink-0 text-[#F24405]" />
                <span className="text-sm leading-relaxed text-gray-700">
                  {item.text}
                </span>
              </li>
            ))}
          </ul>  
        </div>

        <div data-aos="fade-right" data-aos-delay="200" className="oder-1 md:order-2">
          <div className="relative mx-auto aspect-[412/405] w-full max-w-md">
                
            {/* colored blocks */}
            {blocks.map((block, i) => (
              <div key={i} className={`absolute rounded-md ${block.color} ${block.position}`} />
            ))}

            {/* photos */}
            {photos.map((photo) => (
              <img key={photo.src} src={photo.src} alt={photo.alt} className={`absolute rounded-md object-cover 
              ${photo.position}`} />
            ))}
          </div>
        </div>
      </section>
  );
}
 
export default About4;