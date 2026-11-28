import { useState } from "react";
import { Phone, Mail, MapPin } from "lucide-react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const Contact2 = () => {
  // ---------------------------------------------------------------
  // STATE
  // ---------------------------------------------------------------
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  // ---------------------------------------------------------------
  // DATA
  // ---------------------------------------------------------------
  const fields = [
    { name: "name", type: "text", placeholder: "Name" },
    { name: "email", type: "email", placeholder: "Email" },
    { name: "phone", type: "tel", placeholder: "Phone Number" },
    { name: "subject", type: "text", placeholder: "Subject" },
  ];

  const info = {
    phones: "+234 802 2345 123, 802 2345 123",
    email: "info@paybuymax.com",
    addressLines: ["Plot 11, Ogbolu Onwuka,", "Amuwo Odofin GRA, Lagos"],
  };

  const socials = [
    { name: "Facebook", icon: FaFacebookF, href: "#" },
    { name: "Twitter", icon: FaTwitter, href: "#" },
    { name: "Instagram", icon: FaInstagram, href: "#" },
    { name: "LinkedIn", icon: FaLinkedinIn, href: "#" },
  ];

  // ---------------------------------------------------------------
  // SHARED STYLES
  // ---------------------------------------------------------------
  const inputCls =
    "w-full rounded-md border border-[#E9E7E5] bg-[#FFFAF8] px-3 py-3 text-xs text-gray-700 placeholder-gray-500 transition focus:border-[#F24405] focus:outline-none";

  // ---------------------------------------------------------------
  // HANDLERS
  // ---------------------------------------------------------------
  // one handler for every input: the input's `name` tells us which key to update
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // stops the page reloading; send formData to your API here
    console.log("Form submitted:", formData);
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  // ---------------------------------------------------------------
  // RENDER
  // ---------------------------------------------------------------
  return (
    <section id="contact" className="bg-[#FFFAF8] px-5 py-16 md:px-10 lg:px-16 overflow-hidden">
      <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[2.2fr_1fr]">

        {/* ===== Left: form ===== */}
        <div data-aos="fade-right" data-aos-delay="100">
          <h2 className="text-3xl font-bold text-gray-800">
            Contact Us
          </h2>

          <form onSubmit={handleSubmit} className="mt-8">
            <div className="grid gap-x-5 gap-y-9 sm:grid-cols-2">
              {fields.map((field) => (
                <input key={field.name} name={field.name} type={field.type} placeholder={field.placeholder} 
                value={formData[field.name]} onChange={handleChange} required={field.name !== "phone"}
                className={inputCls} />
              ))}
            </div>

            <textarea name="message" placeholder="Write Message" value={formData.message} onChange={handleChange}
            required rows={8} className={`${inputCls} mt-9 resize-none`} />

            <div className="mt-5 flex justify-end">
              <button type="submit" className="rounded-full bg-linear-to-r from-[#FC8255] to-[#F45015] px-12 py-3 
              text-xs font-medium text-white shadow-lg transition hover:scale-95 active:scale-90">
                Submit Now
              </button>
            </div>
          </form>
        </div>

        {/* ===== Right: More About Us card ===== */}
        <aside data-aos="fade-left" data-aos-delay="200" className="self-start rounded-md bg-[#FFF8F1] p-5">
          <h3 className="text-lg font-semibold text-gray-800">
            More About Us
          </h3>
          <p className="mt-3 text-xs leading-relaxed text-gray-600">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus nec
            dictum ac consectetur. Ut a, eu, lobortis odio.
          </p>

          <ul className="mt-12 space-y-4 text-xs font-semibold">

            {/* phone: orange box */}
            <li className="flex items-center gap-2 rounded-md bg-[#F24405] px-3 py-2.5 text-white">
              <Phone size={12} className="shrink-0" />
              <span>
                {info.phones}
              </span>
            </li>

            {/* email: white box */}
            <li className="flex items-center gap-2 rounded-md bg-white px-3 py-2.5 text-gray-800">
              <Mail size={12} className="shrink-0 text-[#F24405]" />
              <a href={`mailto:${info.email}`}>
                {info.email}
              </a>
            </li>

            {/* address: white box */}
            <li className="flex items-start gap-2 rounded-md bg-white px-3 py-2.5 text-gray-800">
              <MapPin size={12} className="mt-0.5 shrink-0 text-[#F24405]" />
              <span className="leading-relaxed">
                {info.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </span>
            </li>
          </ul>

          {/* social icons */}
          <div className="mt-6 flex justify-center gap-3">
            {socials.map(({ name, icon: Icon, href }) => (
              <a key={name} href={href} aria-label={name} className="flex h-7 w-7 items-center justify-center 
              rounded-full bg-[#4A4A4A] text-white transition hover:scale-110 hover:bg-[#F24405]">
                <Icon size={12} />
              </a>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
};

export default Contact2;