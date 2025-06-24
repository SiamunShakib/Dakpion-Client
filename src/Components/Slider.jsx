import React, { useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';

// Import required modules
import { FreeMode, Navigation, Thumbs, Autoplay } from 'swiper/modules';

const Slider = () => {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);

  return (
    <div
      className="relative mx-auto my-5 md:my-10 overflow-hidden rounded-2xl"
      style={{ height: 'calc(100vh - 64px)' }} // Adjust 64px to your navbar height
    >
      {/* Main Swiper */}
      <Swiper
  style={{
    '--swiper-navigation-color': '#fff',
    '--swiper-pagination-color': '#fff',
    height: 'calc(100% - 200px)'
  }}
  loop={true}
  spaceBetween={10}
  navigation={true}
  thumbs={{ swiper: thumbsSwiper }}
  modules={[FreeMode, Navigation, Thumbs, Autoplay]}
  pagination={{ clickable: true }}
  autoplay={{ delay: 3000, disableOnInteraction: false, pauseOnMouseEnter: true }}
  speed={800}
  className="w-full"
>
        <SwiperSlide  className='relative'>
          <img className="w-full h-full object-cover" src="https://swiperjs.com/demos/images/nature-1.jpg" alt="Nature 1" />
          <h1 className='text-5xl absolute top-5 left-2'>hello world</h1>
        </SwiperSlide>
        <SwiperSlide>
          <img className="w-full h-full object-cover" src="https://swiperjs.com/demos/images/nature-2.jpg" alt="Nature 2" />
        </SwiperSlide>
        <SwiperSlide>
          <img className="w-full h-full object-cover" src="https://swiperjs.com/demos/images/nature-3.jpg" alt="Nature 3" />
        </SwiperSlide>
        <SwiperSlide>
          <img className="w-full h-full object-cover" src="https://swiperjs.com/demos/images/nature-4.jpg" alt="Nature 4" />
        </SwiperSlide>
        <SwiperSlide>
          <img className="w-full h-full object-cover" src="https://swiperjs.com/demos/images/nature-5.jpg" alt="Nature 5" />
        </SwiperSlide>
        <SwiperSlide>
          <img className="w-full h-full object-cover" src="https://swiperjs.com/demos/images/nature-6.jpg" alt="Nature 6" />
        </SwiperSlide>
        <SwiperSlide>
          <img className="w-full h-full object-cover" src="https://swiperjs.com/demos/images/nature-7.jpg" alt="Nature 7" />
        </SwiperSlide>
        <SwiperSlide>
          <img className="w-full h-full object-cover" src="https://swiperjs.com/demos/images/nature-8.jpg" alt="Nature 8" />
        </SwiperSlide>
        <SwiperSlide>
          <img className="w-full h-full object-cover" src="https://swiperjs.com/demos/images/nature-9.jpg" alt="Nature 9" />
        </SwiperSlide>
        <SwiperSlide>
          <img className="w-full h-full object-cover" src="https://swiperjs.com/demos/images/nature-10.jpg" alt="Nature 10" />
        </SwiperSlide>
      </Swiper>

      {/* Thumbnail Swiper */}
      <Swiper
        onSwiper={setThumbsSwiper}
        loop={true}
        spaceBetween={10}
        slidesPerView={4}
        freeMode={true}
        watchSlidesProgress={true}
        modules={[FreeMode, Navigation, Thumbs]}
        className="absolute bottom-0 left-0 w-full z-10 bg-white/10 backdrop-blur-2xl"
        style={{ height: '200px' }}
      >
        <SwiperSlide>
          <img className="w-full h-full object-cover rounded-lg" src="https://swiperjs.com/demos/images/nature-1.jpg" alt="Thumb 1" />
        </SwiperSlide>
        <SwiperSlide>
          <img className="w-full h-full object-cover rounded-lg" src="https://swiperjs.com/demos/images/nature-2.jpg" alt="Thumb 2" />
        </SwiperSlide>
        <SwiperSlide>
          <img className="w-full h-full object-cover rounded-lg" src="https://swiperjs.com/demos/images/nature-3.jpg" alt="Thumb 3" />
        </SwiperSlide>
        <SwiperSlide>
          <img className="w-full h-full object-cover rounded-lg" src="https://swiperjs.com/demos/images/nature-4.jpg" alt="Thumb 4" />
        </SwiperSlide>
        <SwiperSlide>
          <img className="w-full h-full object-cover rounded-lg" src="https://swiperjs.com/demos/images/nature-5.jpg" alt="Thumb 5" />
        </SwiperSlide>
        <SwiperSlide>
          <img className="w-full h-full object-cover rounded-lg" src="https://swiperjs.com/demos/images/nature-6.jpg" alt="Thumb 6" />
        </SwiperSlide>
        <SwiperSlide>
          <img className="w-full h-full object-cover rounded-lg" src="https://swiperjs.com/demos/images/nature-7.jpg" alt="Thumb 7" />
        </SwiperSlide>
        <SwiperSlide>
          <img className="w-full h-full object-cover rounded-lg" src="https://swiperjs.com/demos/images/nature-8.jpg" alt="Thumb 8" />
        </SwiperSlide>
        <SwiperSlide>
          <img className="w-full h-full object-cover rounded-lg" src="https://swiperjs.com/demos/images/nature-9.jpg" alt="Thumb 9" />
        </SwiperSlide>
        <SwiperSlide>
          <img className="w-full h-full object-cover rounded-lg" src="https://swiperjs.com/demos/images/nature-10.jpg" alt="Thumb 10" />
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default Slider;
