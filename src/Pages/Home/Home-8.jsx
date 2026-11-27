import { useState } from "react";
import { Plus, X } from "lucide-react";

const faqs = [
  {
    q: "Can I Cancel My Investment Plan?",
    a: "Yes, You can cancel your investment plan after 4weeks from the day of investing.",
  },
  {
    q: "What Is Your Fees Charges?",
    a: "Add your fees explanation here.",
  },
  {
    q: "What Is Your Referral Bonus",
    a: "Add your referral bonus explanation here.",
  },
];

const Home8 = () => {

  // index of the open question (first one open by default), or null = all closed
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="grid md:grid-cols-2 items-center bg-[#FFFAF8] px-5 pt-20 pb-16 md:py-16 
    md:px-10 lg:px-24">
        <div data-aos="zoom-in" data-aos-delay="100">
            <img src="Home-8_img.png" alt="img" className="w-90 md:w-70 lg:w-90" />
        </div>
      <div data-aos="zoom-in" data-aos-delay="200" className="mt-16">
        <h2 className="text-xl font-semibold text-gray-900 md:text-2xl">
          Frequently <span className="text-[#F24405]">Asked Questions</span>
        </h2>

        <div className="mt-5 md:mt-8 space-y-3">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q}>
                <button type="button" onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen} className={`
                flex w-full items-center justify-between px-4 py-3.5 text-left text-sm font-medium cursor-pointer  
                transition-colors duration-300 ${
                    isOpen
                      ? "bg-[#F24405] text-white"
                      : "bg-[#FFE5DC] text-gray-800 hover:bg-[#FFDACD]"
                  }`}>
                  <span>
                    {i + 1}. {item.q}
                  </span>
                  {isOpen ? <X size={18} /> : <Plus size={18} />}
                </button>

                {/* grid-rows trick animates the height open and closed */}
                <div className={`grid transition-all duration-300 ease-in-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0" }`}>
                  <div className="overflow-hidden">
                    <p className="pb-1 pt-3 text-xs text-gray-700">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex justify-end">
          <a href="#faq" className="rounded-full bg-linear-to-r from-[#FC8357] to-[#F45318] px-8 py-3 text-xs 
          font-medium text-white shadow-lg transition hover:scale-95 active:scale-90">
            View More
          </a>
        </div>
      </div>
    </section>
  );
};

export default Home8;