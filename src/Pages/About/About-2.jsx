const image = {
    src: "/About-2_img-2.png", // put your photo in the public folder
    alt: "Trading on a phone and laptop",
};

const About2 = () => {
    return ( 
        <section className="bg-[#FFFAF8] grid md:grid-cols-2 items-center gap-12 md:gap-0 xl:gap-64 pt-16 px-5 md:px-10 
        lg:px-24 overflow-hidden">
            <div data-aos="fade-left" data-aos-delay="100" className="">
                <h1 className="text-xs font-medium uppercase tracking-wide text-[#F24405]">
                    ABOUT US
                </h1>
                <h2 className="text-xl text-[#4A4A4A] font-semibold pt-1 pb-2">
                    From The Management
                </h2>
                <p className="text-sm text-[#595959]">
                    Welcome to PayBuyMax Tech, your number one source for trading
                    cryptocurrency, gift cards and more. We're dedicated to providing you
                    the very best of trading, with an emphasis on integrity, passion
                    and professionalism.
                </p>
                <p className="text-sm pt-3 lg:pt-6 text-[#595959]">
                    Founded in 2015 by two friends and colleagues Engr Okenwa & Engr Okolo.
                    PayBuyMax Tech has come a long way from its beginnings. Engr. Okolo first
                    started out trading bitcoins and gift cards as a hobby in his home,
                    his passion has remained to make trading easy and enable free banking for all.
                </p>
                <p className="text-sm pt-3 lg:pt-6 text-[#595959]">
                    We hope you enjoy our services as much as we enjoy offering them to you. If
                     you have any questions or comments, please don't hesitate to contact us.
                </p>
                <p className="text-sm pt-3 lg:pt-6 text-[#595959]">
                    Sincerely, <br /> PayBuyMax Tech Mgt.
                </p>
            </div>

            <div data-aos="fade-right" data-aos-delay="200">
                <div className="relative mx-auto aspect-[320/389] w-full max-w-xs md:max-w-70 lg:max-w-xs">

                    {/* separate block 1: yellow, top-left, sticks out behind the photo */}
                    <div className="absolute left-0 top-0 h-[32%] md:h-[59%] w-[28%] md:w-[42%] bg-[#FFCC29]" />
                
                    {/* separate block 2: orange, bottom-right, sticks out behind the photo */}
                    <div className="absolute bottom-0 right-0 md:-right-10 h-[32%] md:h-[59%] w-[28%] md:w-[42%] 
                    bg-[#F24405]" />
                
                    {/* the photo sits on top (z-10) and is inset a little, so both blocks peek out */}
                    <img src={image.src} alt={image.alt} className="absolute left-[6.2%] top-[5.7%] z-10 h-[89%] 
                    md:w-[100%] rounded-sm object-cover" />
                </div>
            </div>
        </section>
    );
}
 
export default About2;