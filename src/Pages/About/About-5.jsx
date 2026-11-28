import { Fragment } from "react";

const About5 = () => {

    const items = [
    {
      circle: {
        label: "MISSION",
        color: "bg-[#F24405]",
        textSize: "text-lg md:text-[clamp(0.9rem,2vw,1.4rem)]",
        position: "md:left-[38.7%] md:top-[0.6%]",
      },
      card: {
        title: "Our Mission",
        text: "To be the leading exchange in Nigeria, offering our services at optimum price while availing our customers the benefit of enjoying instant and seamless payment.",
        position: "md:left-[6.1%] md:top-[0.6%]",
      },
    },
    {
      circle: {
        label: "VISION",
        color: "bg-[#FFCC29]",
        textSize: "text-xl md:text-[clamp(1rem,2.6vw,1.9rem)]",
        position: "md:left-[58%] md:top-[39.9%]",
      },
      card: {
        title: "Our Vision",
        text: "To add value, sensitize and ensure customers are financially independent.",
        position: "md:left-[68.9%] md:top-[13.9%]",
      },
    },
    {
      circle: {
        label: "CORE VALUES",
        color: "bg-[#1BA64B]",
        textSize: "text-lg md:text-[clamp(0.9rem,2vw,1.4rem)]",
        position: "md:left-[19.2%] md:top-[39.9%]",
      },
      card: {
        title: "Our Core Values",
        list: ["Integrity", "Passion", "Professionalism"],
        position: "md:left-[44%] md:top-[78.9%]",
      },
    },
  ];
  
  return ( 
    <section className="bg-[#FFFAF8] pt-14 pb-14 px-5 md:px-10 lg:px-24 overflow-hidden">
      <h1 data-aos="fade-up" className="text-2xl font-semibold text-center 
      text-[#4A4A4A]">
          Mission, Vission & Core Values
      </h1>

      <div data-aos="zoom-in" className=" flex flex-col place-content-center items-center mt-12 gap-8 md:relative 
      md:block md:aspect-[771/531] md:gap-0">
        {items.map(({ circle, card }) => (
          <Fragment key={circle.label}>
            {/* coloured circle */}
            <div className={`flex h-40 w-40 items-center justify-center rounded-full text-center font-semibold 
            text-white md:absolute md:h-auto md:w-[23.5%] md:aspect-square ${circle.color} ${circle.textSize} 
            ${circle.position}`}>
              {circle.label}
            </div>

            {/* text card with the grey line on its top and left */}
            <div className={`w-full max-w-xs border-l border-t border-[#A4A2A1] px-3 pb-4 pt-2 md:absolute 
            md:w-[25.8%] md:max-w-none ${card.position}`}>
              <h3 className="text-xl font-semibold text-[#4A4A4A]">
                {card.title}
              </h3>

              {card.text && (
                <p className="mt-3 text-xs leading-relaxed text-[#595959]">
                  {card.text}
                </p>
              )}

              {card.list && (
                <ul className="mt-3 text-sm leading-relaxed text-[#595959]">
                  {card.list.map((line) => (
                    <li key={line}>
                      {line}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Fragment>
        ))}
      </div>
    </section>
  );
}
 
export default About5;