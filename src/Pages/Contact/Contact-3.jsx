import { useState } from "react";
import { Search, ExternalLink } from "lucide-react";

const Map = () => {
  // ---------------------------------------------------------------
  // DATA
  // ---------------------------------------------------------------
  const defaultPlace = "Plot 11, Ogbolu Onwuka, Amuwo Odofin GRA, Lagos";

  // ---------------------------------------------------------------
  // STATE
  // ---------------------------------------------------------------
  const [input, setInput] = useState(defaultPlace); // what you type
  const [place, setPlace] = useState(defaultPlace); // what the map shows

  // ---------------------------------------------------------------
  // DERIVED VALUES
  // ---------------------------------------------------------------
  const embedUrl = `https://www.google.com/maps?q=${encodeURIComponent(place)}&z=15&output=embed`;
  const openUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;

  // ---------------------------------------------------------------
  // HANDLERS
  // ---------------------------------------------------------------
  const handleSearch = (e) => {
    e.preventDefault();
    if (input.trim()) setPlace(input.trim()); // changing `place` reloads the map
  };

  // ---------------------------------------------------------------
  // RENDER
  // ---------------------------------------------------------------
  return (
    <section id="map" className="bg-[#FFFAF8] pt-5 px-5 pb-16 md:px-10 lg:px-16 overflow-hidden">
      <div data-aos="zoom-in" className="relative mx-auto h-80 max-w-5xl overflow-hidden rounded-xl shadow-lg md:h-96">

        {/* the map itself: drag, zoom and click pins all work natively */}
        <iframe key={place} title="Paybuymax location map" src={embedUrl} loading="lazy" allowFullScreen
        referrerPolicy="no-referrer-when-downgrade" className="h-full w-full border-0" />

        {/* search bar floating on top of the map */}
        <form onSubmit={handleSearch} className="absolute left-3 right-3 top-3 flex max-w-sm items-center gap-2 
        rounded-full bg-white px-4 py-2 shadow-lg">
          <input type="text" value={input} onChange={(e) => setInput(e.target.value)} 
          placeholder="Search a place or address..." aria-label="Search the map" className="min-w-0 flex-1 
          bg-transparent text-xs text-gray-800 placeholder-gray-500 focus:outline-none" />
          <button type="submit" aria-label="Search" className="flex h-7 w-7 shrink-0 items-center justify-center 
          rounded-full bg-[#F24405] text-white transition hover:scale-110 active:scale-90">
            <Search size={14} />
          </button>
        </form>

        {/* open in the full Google Maps app / site */}
        <a href={openUrl} target="_blank" rel="noreferrer" className="absolute bottom-3 left-3 flex items-center gap-1.5
        rounded-full bg-white px-4 py-2 text-xs font-medium text-[#F24405] shadow-lg transition hover:scale-95">
          Open in Google Maps
          <ExternalLink size={12} />
        </a>
      </div>
    </section>
  );
};

export default Map;