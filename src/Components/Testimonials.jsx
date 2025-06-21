import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";
import { useState } from "react";

const testimonials = [
  {
    id: 1,
    name: "Aminul Islam",
    title: "Web Developer",
    image: "https://i.pravatar.cc/100?img=1",
    message:
      "Dakpion made it super easy for me to find freelance projects. I've already completed 5 bookings with great feedback!",
  },
  {
    id: 2,
    name: "Mim Akter",
    title: "Graphic Designer",
    image: "https://i.pravatar.cc/100?img=5",
    message:
      "I got hired through Dakpion within 2 days of posting my service. I love the simple and smooth booking process.",
  },
  {
    id: 3,
    name: "Tanvir Rahman",
    title: "Client - Dhaka",
    image: "https://i.pravatar.cc/100?img=12",
    message:
      "I needed quick AC repair and found someone within 10 minutes. Payment and communication were super smooth!",
  },
  {
    id: 4,
    name: "Shila Binte",
    title: "Tutor",
    image: "https://i.pravatar.cc/100?img=7",
    message:
      "Dakpion helped me start my tutoring service in just one click. Now I’m earning regularly while studying!",
  },
];

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  return (
    <section className="py-10">
      <div className="text-center px-4">
        <h2 className="text-4xl font-extrabold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent mb-4">
          What Our Users Say
        </h2>
        <p className="text-primary text-lg max-w-xl mx-auto">
          Real feedback from people using Dakpion every day.
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-4 p-10 overflow-hidden">
         <Swiper
            modules={[Autoplay]}
            slidesPerView={3}
            spaceBetween={30}
            loop={true}
            centeredSlides={true}
            onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
            autoplay={{ delay: 4000 }}
            className="w-full max-w-6xl mx-auto overflow-hidden"
            >
      {testimonials.map((review, index) => {
        const isActive = index === activeIndex;
        return (
          <SwiperSlide key={review.id}>
            <div
              className={`rounded-3xl p-6 shadow-xl transition-all duration-300 h-full my-10 ${
                isActive
                  ? "scale-105 opacity-100 bg-black/10"
                  : "scale-95 opacity-50 bg-black/5"
              }`}
            >
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={review.image}
                  alt={review.name}
                  className="w-14 h-14 rounded-full ring-2 ring-offset-2 ring-cyan-400 object-cover"
                />
                <div>
                  <h4 className="font-semibold text-primary text-lg">{review.name}</h4>
                  <p className="text-sm text-gray-400">{review.title}</p>
                </div>
              </div>
              <p className="text-secondary text-sm leading-relaxed">
                “{review.message}”
              </p>
            </div>
          </SwiperSlide>
        );
      })}
    </Swiper>
      </div>
    </section>
  );
};

export default Testimonials;
