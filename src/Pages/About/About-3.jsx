const images = {

    // separate image 1: the blue network / mesh sphere (goes behind)
    mesh: { src: "/About-3_img-1.png", alt: "img" },

    // separate image 2: the round photo (goes in front)
    photo: { src: "/About-3_img-2.png", alt: "Trading app on a phone" },
};

const About3 = () => {
    return ( 
        <section className="bg-[#FFFAF8] grid md:grid-cols-2 items-center pt-20 gap-10 xl:gap-60 px-5 
        md:px-10 lg:px-24 overflow-hidden">
            <div data-aos="fade-left" data-aos-delay="100">
                <div className="relative aspect-square w-full max-w-sm">

                    {/* behind: the mesh sphere, full size of the box */}
                    <img src={images.mesh.src} alt={images.mesh.alt} aria-hidden="true" className="absolute inset-0 z-0 
                    h-full w-full object-contain" />
                
                    {/* in front: the round photo, about 85% of the mesh, centered on top of it */}
                    <img src={images.photo.src} alt={images.photo.alt} className="absolute inset-[7.4%] z-10 h-[85%] 
                    w-[85%] rounded-full object-cover" />
                </div>
            </div>

            <div data-aos="fade-right" data-aos-delay="200">
                <h1 className="text-xs font-medium uppercase tracking-wide text-[#F24405]">
                    WHAT WE DO
                </h1>
                <h2 className="text-xl text-[#4A4A4A] font-semibold pt-1 pb-4">
                    Trading Cryptocurrency
                </h2>
                <p className="text-sm text-[#595959]">
                    PayBuyMax Tech offer competitive rates for cryptocurrency 
                    (BTC, USDT, ETH,LTC, BNB, DOGE ETC) and electronic assets
                    (gift cards, zelle, cashapp, greendot, Lille, sofi, money lion,
                    EDD spending, aspiration, paypal, Skrill, neteller etc) in Nigeria
                    and this is possible because we are licensed to trade on two international
                    forex broker platforms.
                </p>
                <p className="text-sm text-[#595959] pt-3 lg:pt-6">
                    Paybuymax is into trading of cryptocurrency, giftcards and electronic assets.
                </p>
            </div>
        </section>
    );
}
 
export default About3;