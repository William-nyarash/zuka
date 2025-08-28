import LeaderSlider from "./Slider";
import SlideShow from "./slideshow";

const Home =()=> {

return (
    <>
        <section
  className="
    relative min-h-screen w-full flex justify-center flex-wrap 
    text-[#ebedef] text-center flex-col content-center
    bg-[url('/image.png')] bg-cover bg-center bg-no-repeat
    before:content-[''] before:absolute before:inset-0 before:bg-black/40
  "
>
            <div className="z-10 relative">
                    <h1 className="text-8xl  text-transparent bg-clip-text gradient-text  font-extrabold mb-0.5">
                        Zuka
                    </h1>
                    <p className="font-['Fragment_Mono',monospace] mt-4 text-lg ">zetech university knowledge ambassordors</p>
            </div>
        </section>
        <section className="mb-2 flex justify-center items-center h-[200px] bg-[#041E42]">
            <div className="mx-auto w-full sm:max-w-[700px]">
                <div className=" flex  items-center justify-center py-[3em] h-24 gap-2.5">
                    <div className="cta-button rounded-3xl text-center p-[0.5em] w-[30%] bg-[#BA5624] text-[#FFFFFF] uppercase text-[.9rem]">Join Us</div>
                    <div className="cta-button rounded-3xl w-[30%] text-center p-[0.5em] bg-[#BA5624] text-[#FFFFFF] uppercase text-[.9rem]">Events</div>
                </div>
            </div>
        </section>
        <section className="about w-[90%] mx-auto sm:max-w-[760px]">
            <h2 className="mb-[0.3em] text-center font-['Modak',_system-ui] text-[2.1em] text-[#041e4292]">About Zuka</h2>
            <div className="">
                <div className="frst-about border text-[#FFFFFF] border-[lightblue] rounded-[12px] px-[0.9em] py-[0.6em] mb-[2em] bg-[#87370fdc]">
                    <div className="about-desc">Who We are</div>
                    <p>The Zetech University Knowledge Ambassadors (ZUKA) is a student-led club formed under the guidance of the University Library. We are a vibrant community of knowledge enthusiasts who believe in the power of information, learning, and innovation.</p>
                </div>
                <div className="scnd-about border border-[lightblue] rounded-[12px] px-[0.5em] py-[0.3em] mb-[2em] bg-[#81d4fa75]">
                    <div className="about-desc">Our Story</div>
                    <p>Founded to nurture a culture of knowledge-sharing, ZUKA brings together students from diverse backgrounds who are passionate about education, personal growth, and service to society. What started as a university initiative has grown into a movement that inspires curiosity, leadership, and creativity among its members.</p>
                </div>
                <div className="frst-about border text-[#FFFFFF] border-[lightblue] rounded-[12px] px-[0.9em] py-[0.6em] mb-[2em] bg-[#87370fdc]">
                    <div className="about-desc">Our Mission</div>
                    <p>To impact the community through knowledge, awareness, and Corporate Social Responsibility (CSR) activities, while empowering students to become lifelong learners and change-makers.</p>
                </div>
                <div className="scnd-about border border-[lightblue] rounded-[12px] px-[0.5em] py-[0.3em] mb-[2em] bg-[#81d4fa75]">
                    <div className="about-desc">Our Vision</div>
                    <p>A world where knowledge is shared freely, communities are uplifted through learning, and students lead with purpose and integrity.</p>
                </div>
                <div className="frst-about border text-[#FFFFFF] border-[lightblue] rounded-[12px] px-[0.9em] py-[0.6em] mb-[2em] bg-[#87370fdc]">
                    <div className="about-desc">
                        Our Goals
                    </div>
                    <ul>
                        <li>Promote a reading and knowledg-sharing culture within Zetech University and beyond.</li>
                        <li>Organize community outreach and CSR projects that make positive difference.</li>
                        <li>Build leadership, teamwork and communication skills among members.</li>
                        <li>Support innovadtion and critical thinking through research and collaboration.</li>
                    </ul>
                </div>
            </div>
        </section>
        <section className="w-[100%] sm:max-w-[760px] bg-[#5C6D70]  py-3 pb-[3em]">
            <div className="hall-fame mb-2 text-2xl text-center ">
                Hall of fame
            </div>
                <SlideShow />
        </section>
        <section className=" w-full h-[120px] bg-[#041E42]">
            <div className=" flex  items-center justify-center py-[3em] h-24 gap-2.5">
                <div className="cta-button rounded-3xl text-center p-[0.5em] w-[30%] bg-[#BA5624] text-[#FFFFFF] uppercase text-[.9rem]">Join Us</div>
                <div className="cta-button rounded-3xl w-[30%] text-center p-[0.5em] bg-[#BA5624] text-[#FFFFFF] uppercase text-[.9rem]">Events</div>
            </div>
        </section>
    </>
)
}
export default Home;