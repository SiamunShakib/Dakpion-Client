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
    fetch('http://localhost:3000/reviews')
    .then(res => res.json())
    .then(data => setReviews(data))
}, [])

  return (
    <section className="py-10">
       <div className="flex items-center gap-4 mb-10">
            <div className="w-1.5 h-14 bg-gradient-to-b from-indigo-500 via-purple-500 to-pink-500 rounded-sm"></div>
            <div>
                <h2 className="text-4xl md:text-5xl font-black text-primary leading-tight">
                    What Our <span className="text-indigo-600">Users</span> Say
                </h2>
                <p className="text-gray-300 text-lg max-w-2xl mx-auto">  Real feedback from people using Dakpion every day.</p>
            </div>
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
      {reviews.map((review, index) => {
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
                  src={review.photoURL || 'https://i.ibb.co/PvTtyb2t/free-user-icon-3296-thumb.png'}
                  alt={review.userName}
                  className="w-14 h-14 rounded-full ring-2 ring-offset-2 ring-cyan-400 object-cover"
                />
                <div>
                  <h4 className="font-semibold text-primary text-lg">{review.userName}</h4>
                  <p className="text-sm text-gray-400">{review.userEmail}</p>
                </div>
              </div>
              <p className="text-secondary text-sm leading-relaxed">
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
