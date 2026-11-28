const Home2 = () => {
    return ( 
        <section className="grid md:grid-cols-2 items-center bg-[#FFFAF8] pt-14 px-5 md:px-10 lg:px-24">
            <div data-aos="zoom-in" data-aos-delay="100">
                <img src="/Home-2_img.png" alt="img" className="lg:w-110" />
            </div>  
            <div data-aos="zoom-in" data-aos-delay="200" className="mt-10 lg:mt-14">
                <h6 className="text-xs font-medium uppercase tracking-wide text-[#F24405]">
                    Best Trading Experience
                </h6>
                <h2 className="mt-2 text-xl font-semibold text-gray-800 md:text-2xl">
                    Trade Anywhere &amp; Anytime!
                </h2>
                <p className="mt-4 lg:w-112 text-base leading-relaxed text-gray-600">
                    Welcome to PayBuyMax Tech, your number one source for trading
                    cryptocurrency, gift cards and more. We're dedicated to providing you
                    the very best of trading, with an emphasis on integrity, passion and
                    professionalism.
                </p>
                <p className="mt-3 xl:mt-6 text-base lg:w-110 leading-relaxed text-gray-600">
                    Paybuymax is into trading of cryptocurrency, giftcards and electronic
                    assets
                </p>
                <a href="/about" className="mt-5 xl:mt-10 inline-block rounded-full
                bg-linear-to-r from-[#FF7A4A] to-[#F24405] px-6 md:px-8 py-2.5 text-sm font-medium 
                text-white shadow-md transition hover:scale-95 active:scale-90">
                    About US
                </a>
            </div>
        </section>
     );
}
 
export default Home2;