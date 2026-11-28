const Home5 = () => {
    return ( 
        <section className="bg-[#FFFAF8] text-center pt-14 md:pt-16 md:pb-14 lg:pb-0">
            <h1 data-aos="fade-up" data-aos-delay="100" className="text-2xl font-semibold ">
                Start Trading Today!
            </h1>
            <p data-aos="fade-up" data-aos-delay="200" className="text-sm pt-4">
            Our dynamic platform developed specifically for easy trading and investments.
            </p>
            <div data-aos="fade-up" data-aos-delay="300" className="flex justify-center">
                <a href="#sell" className=" md:w-32 mt-5 lg:mt-8 rounded-full bg-[#F24405] px-6 md:px-8 py-2.5 
                text-sm font-semibold bg-linear-to-r from-[#FF9671] to-[#F24405] shadow-lg transition 
                hover:scale-95 active:scale-90 text-white">
                    Sell Now
                </a>
            </div>
            <div data-aos="zoom-in" className="flex justify-center mt-8 lg:pb-12">
                <img src="Home-5_img.png" alt="img" className="w-110" />
            </div>
        </section>
     );
}
 
export default Home5;