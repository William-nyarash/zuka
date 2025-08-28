import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css"; 


const LeaderSlider =()=> {

  return (
    <Swiper
      direction="horizontal"   // 👈 default (can omit this)
      slidesPerView={1}        // show 1 slide at a time
      spaceBetween={0}         // gap between slides
      pagination={{ clickable: true }}
      navigation
      className="w-full"
    >
        <SwiperSlide >
            <div className="w-[80%] border-2 border-red-500 text-center flex justify-center flex-col items-center px-[1.5em] py-[0.6em] rounded-[31px_0_31px_0]">
                <div className="w-[140px] h-[140px] overflow-hidden flex justify-center items-center border-2 border-transparent rounded-full">
                        <img src="../public/vitaliy-shevchenko-WXSw_Dt9VgU-unsplash.jpg" alt="user" className="max-w-full h-full object-cover" />
                </div>
             <div className="profile">
                <div className="leader-name">waren</div>
                    <div className="role">Chairman</div>
                <p className="tenure">2000-2010</p>
             </div>
            </div>
        </SwiperSlide>
                <SwiperSlide >
            <div className="w-[80%] border-2 border-red-500 text-center flex justify-center flex-col items-center px-[1.5em] py-[0.6em] rounded-[31px_0_31px_0]">
                <div className="w-[140px] h-[140px] overflow-hidden flex justify-center items-center border-2 border-transparent rounded-full">
                        <img src="../public/vitaliy-shevchenko-WXSw_Dt9VgU-unsplash.jpg" alt="user" className="max-w-full h-full object-cover" />
                </div>
             <div className="profile">
                <div className="leader-name">waren</div>
                    <div className="role">Chairman</div>
                <p className="tenure">2000-2010</p>
             </div>
            </div>
        </SwiperSlide>
                <SwiperSlide >
            <div className="w-[80%] border-2 border-red-500 text-center flex justify-center flex-col items-center px-[1.5em] py-[0.6em] rounded-[31px_0_31px_0]">
                <div className="w-[140px] h-[140px] overflow-hidden flex justify-center items-center border-2 border-transparent rounded-full">
                        <img src="../public/vitaliy-shevchenko-WXSw_Dt9VgU-unsplash.jpg" alt="user" className="max-w-full h-full object-cover" />
                </div>
             <div className="profile">
                <div className="leader-name">waren</div>
                    <div className="role">Chairman</div>
                <p className="tenure">2000-2010</p>
             </div>
            </div>
        </SwiperSlide>
                <SwiperSlide >
            <div className="w-[80%] border-2 border-red-500 text-center flex justify-center flex-col items-center px-[1.5em] py-[0.6em] rounded-[31px_0_31px_0]">
                <div className="w-[140px] h-[140px] overflow-hidden flex justify-center items-center border-2 border-transparent rounded-full">
                        <img src="../public/vitaliy-shevchenko-WXSw_Dt9VgU-unsplash.jpg" alt="user" className="max-w-full h-full object-cover" />
                </div>
             <div className="profile">
                <div className="leader-name">waren</div>
                    <div className="role">Chairman</div>
                <p className="tenure">2000-2010</p>
             </div>
            </div>
        </SwiperSlide>
    </Swiper>
  )
}

export default LeaderSlider
            // <div className="leader-con flex p-[1.2em] content-center justify-evenly gap-3 overflow-x-scroll snap-x snap-mandatory">/