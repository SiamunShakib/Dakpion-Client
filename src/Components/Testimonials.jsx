import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";
import { useEffect, useState } from "react";

//   {
//     id: 1,
//     name: "Aminul Islam",
//     title: "Web Developer",
//     image: "https://i.pravatar.cc/100?img=1",
//     message:
//       "Dakpion made it super easy for me to find freelance projects. I've already completed 5 bookings with great feedback!",
//   },
//   {
//     id: 2,
//     name: "Mim Akter",
//     title: "Graphic Designer",
//     image: "https://i.pravatar.cc/100?img=5",
//     message:
//       "I got hired through Dakpion within 2 days of posting my service. I love the simple and smooth booking process.",
//   },
//   {
//     id: 3,
//     name: "Tanvir Rahman",
//     title: "Client - Dhaka",
//     image: "https://i.pravatar.cc/100?img=12",
//     message:
//       "I needed quick AC repair and found someone within 10 minutes. Payment and communication were super smooth!",
//   },
//   {
//     id: 4,
//     name: "Shila Binte",
//     title: "Tutor",
//     image: "https://i.pravatar.cc/100?img=7",
//     message:
//       "Dakpion helped me start my tutoring service in just one click. Now I’m earning regularly while studying!",
//   },
// ];

const Testimonials = () => {
    const [reviews, setReviews] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);


//   load reviews for api
useEffect(() => {
    fetch('https://dakpion-server.vercel.app/reviews')
    .then(res => res.json())
    .then(data => setReviews(data))
}, [])

  return (
<section className="py-6 sm:py-8 md:py-10">
  <div className="flex items-start gap-3 sm:gap-4 mb-8 sm:mb-10 px-4 sm:px-6 lg:px-0">
    <div className="w-1 h-10 sm:w-1.5 sm:h-14 bg-gradient-to-b from-indigo-500 via-purple-500 to-pink-500 rounded-sm"></div>
    <div>
      <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-primary leading-tight">
        What Our <span className="text-indigo-600">Users</span> Say
      </h2>
      <p className="text-gray-300 text-sm sm:text-base md:text-lg max-w-xl mt-1 sm:mt-2">
        Real feedback from people using Dakpion every day.
      </p>
    </div>
  </div>

  <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8">
    <Swiper
      modules={[Autoplay]}
      loop={true}
      centeredSlides={true}
      autoplay={{ delay: 4000 }}
      onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
      breakpoints={{
        0: {
          slidesPerView: 1,
          spaceBetween: 12,
        },
        640: {
          slidesPerView: 1.2,
          spaceBetween: 16,
        },
        768: {
          slidesPerView: 2,
          spaceBetween: 24,
        },
        1024: {
          slidesPerView: 3,
          spaceBetween: 30,
        },
      }}
      className="w-full"
    >
      {reviews.map((review, index) => {
        const isActive = index === activeIndex;
        return (
          <SwiperSlide key={review.id}>
            <div
              className={`rounded-2xl sm:rounded-3xl p-4 sm:p-5 md:p-6 shadow-xl transition-all duration-300 h-full my-6 sm:my-8 md:my-10 ${
                isActive
                  ? "scale-105 opacity-100 bg-black/10"
                  : "scale-95 opacity-50 bg-black/5"
              }`}
            >
              <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                <img
                  src={
                    review.userPhoto ||
                    "https://i.ibb.co/PvTtyb2t/free-user-icon-3296-thumb.png"
                  }
                  alt={review.userName}
                  className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full ring-2 ring-offset-2 ring-cyan-400 object-cover"
                />
                <div>
                  <h4 className="font-semibold text-primary text-sm sm:text-base md:text-lg">
                    {review.userName}
                  </h4>
                  <p className="text-xs sm:text-sm text-gray-400">{review.userEmail}</p>
                </div>
              </div>
              <p className="text-secondary text-xs sm:text-sm md:text-base leading-relaxed">
                “{review.reviewText}”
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
