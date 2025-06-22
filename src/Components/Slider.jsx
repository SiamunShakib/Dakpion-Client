import React from "react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { SwiperSlide, Swiper } from "swiper/react";
// import './swiper-custom.css';


import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
const Slider = () => {
  return (
    <div className="relative z-0 mx-auto my-5 md:my-10 xl:mt-20 rounded-2xl ">
      {import.meta.env.VITE_name}
      <Swiper
       modules={[Navigation, Pagination, Autoplay]}
      spaceBetween={30}
      slidesPerView={1}
      navigation
      pagination={{ clickable: true }}
      autoplay={{ delay: 30000, disableOnInteraction: false, pauseOnMouseEnter: true }}
      speed={800}
      loop={true}
    >
      
        <SwiperSlide>
          <img className="w-full h-full object-cover" src="https://i.ibb.co/4gfJqYf0/fc2551bb-823a-49f7-85c4-aafd9623029c-jpg-1.png" alt="Slide 1" />
        </SwiperSlide>
        <SwiperSlide>
          <img className="w-full h-full object-cover" src="https://i.ibb.co/8L6kH0n8/fc2551bb-823a-49f7-85c4-aafd9623029c-jpg.png" alt="Slide 2" />
        </SwiperSlide>
        <SwiperSlide>
          <img className="w-full h-full object-cover" src="https://i.ibb.co/CpXksHCz/Untitled-design-3.png" alt="Slide 3" />
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default Slider;
