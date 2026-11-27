const Learn2 = () => {
    return ( 
        <section className="bg-[#FFFAF8] flex md:flex-row flex-col-reverse items-center pt-7 md:pt-14 pb-14 px-5 
        md:px-10 lg:px-24">
            <div data-aos="zoom-in" data-aos-delay="100">
                <h1 className="text-xs font-medium uppercase tracking-wide text-[#F24405]">
                    Training
                </h1>
                <h2 className="py-3 text-2xl text-[#4A4A4A] font-semibold">
                    Learn More About Crypto and Blockchain
                </h2>
                <p className="text-[#595959] md:w-90 xl:w-117">
                    No matter how well-informed and educated you think you are, the topics
                    of blockchain and cryptocurrency are inexhaustible. You more than likely
                    won’t start trading like a pro or go all the way to the deep depths of
                    blockchain tech in a month, but if you’re focused and consistent enough
                    in your self-educating process you are destined to succeed. So the main
                    trick is to keep the self-education process going.
                </p>
                <div className="mt-6 xl:mt-12">
                    <a href="/learn" className="md:w-32 rounded-full bg-[#F24405] px-6 md:px-8 py-2.5 md:py-3 text-sm
                    font-semibold bg-linear-to-r from-[#FF9671] to-[#F24405] shadow-lg transition hover:scale-95 
                    active:scale-90 text-white">
                        Learn More
                    </a>
                </div>
            </div>
            <div data-aos="zoom-in" data-aos-delay="200" className="mb-7 md:mb-0 m-auto">
                <img src="Home-7_img.png" alt="img" className="md:w-90 lg:w-100 m-auto" />
            </div>
        </section>
    );
}
 
export default Learn2;