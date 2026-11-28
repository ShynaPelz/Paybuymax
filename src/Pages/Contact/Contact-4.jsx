import { useState } from "react";

const Contact4 = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // stops the page reloading; connect your API here
    console.log("Subscribed:", email);
    setEmail("");
  };

  return (
    <section data-aos="zoom-in" className="bg-white px-5 py-12 text-center md:px-10 lg:px-16 overflow-hidden">
      <p className="text-xs font-medium uppercase tracking-wide text-[#F24405]">
        Sign up for free.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#4A4A4A] md:text-3xl">
        Start investing today!
      </h2>

      <form onSubmit={handleSubmit} className="mx-auto mt-8 flex max-w-xs items-end border-b border-gray-400 
      focus-within:border-[#F24405]">
        <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email..."
        className="min-w-0 flex-1 bg-transparent pb-1 text-xs text-gray-700 placeholder-gray-500 
        focus:outline-none" />
        <button type="submit" className="pb-1 text-base font-bold text-[#F24405] transition hover:opacity-70 
        active:scale-95 cursor-pointer">
          Subscribe
        </button>
      </form>
    </section>
  );
};

export default Contact4;