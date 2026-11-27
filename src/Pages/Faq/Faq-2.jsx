import { useState } from "react";
import { Plus, X } from "lucide-react";

const Faq2 = () => {

  // ---------------------------------------------------------------
  // DATA  (replace these with your real questions and answers)
  // ---------------------------------------------------------------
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
      q: "What Is Your Referral Bonus?",
      a: "Add your referral bonus explanation here.",
    },
    {
      q: "How Do I Create An Account?",
      a: "Add the steps for creating an account here.",
    },
    {
      q: "How Long Does A Withdrawal Take?",
      a: "Add your withdrawal time here.",
    },
    {
      q: "Which Cryptocurrencies Do You Trade?",
      a: "Add the list of supported cryptocurrencies here.",
    },
    {
      q: "Which Gift Cards Do You Accept?",
      a: "Add the list of accepted gift cards here.",
    },
    {
      q: "Is My Money Safe With You?",
      a: "Add your security and safety information here.",
    },
    {
      q: "What Is The Minimum Amount I Can Trade?",
      a: "Add your minimum trade amount here.",
    },
    {
      q: "How Can I Contact Support?",
      a: "Add your support contact details here.",
    },
  ];

  // ---------------------------------------------------------------
  // STATE: index of the open question (first one open), or null = all closed
  // ---------------------------------------------------------------
  const [open, setOpen] = useState(0);

  // ---------------------------------------------------------------
  // HANDLERS
  // ---------------------------------------------------------------
  const toggle = (i) => setOpen(open === i ? null : i);

  // ---------------------------------------------------------------
  // RENDER
  // ---------------------------------------------------------------
  return (
    <section id="faq" className="bg-[#FFFAF8] px-5 pb-20 pt-20 md:px-10 lg:px-16">
      <div className="mx-auto max-w-4xl">

        {/* heading */}
        <div className="text-center">
          <p data-aos="fade-up" data-aos-delay="100" className="text-lg font-medium uppercase tracking-wide 
          text-[#F24405]">
            FAQ
          </p>
          <h1 data-aos="fade-up" data-aos-delay="200" className="mt-2 text-2xl font-bold text-[#4A4A4A] md:text-3xl">
            Frequently Asked Questions
          </h1>
        </div>

        {/* questions */}
        <div data-aos="zoom-in" className="mt-8 space-y-3">
          {faqs.map((item, i) => {
            const isOpen = open === i;

            return (
              <div key={item.q}>
                <button type="button" onClick={() => toggle(i)} aria-expanded={isOpen} className={`flex w-full 
                items-center justify-between rounded-sm px-4 py-3.5 text-left text-sm cursor-pointer transition-colors 
                duration-300 ${
                    isOpen
                      ? "bg-[#F24405] text-white"
                      : "bg-[#FFE5DC] text-gray-700 hover:bg-[#FFDACD]"
                  }`}>
                  <span>
                    {i + 1}. {item.q}
                  </span>
                  {isOpen ? <X size={16} /> : <Plus size={16} />}
                </button>

                {/* grid-rows trick animates the height open and closed */}
                <div className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}>
                  <div className="overflow-hidden">
                    <p className="pb-1 pt-2.5 text-xs text-gray-600">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Faq2;