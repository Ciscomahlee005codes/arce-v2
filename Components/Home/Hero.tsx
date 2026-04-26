"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, EffectFade, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

const heroSlides = [
  { id: 1, background: "/Images/House-4.jpg", title: "Find Your Next Home with", brand: "ARCE Housing Agency", desc: "No more agent wahala! Browse verified rentals that fit your pocket and your lifestyle. Peace of mind starts here." },
  { id: 2, background: "/Images/House-6.jpg", title: "Rent Smarter. Live Better", brand: "ARCE Housing Agency", desc: "From self-cons to family flats, ARCE makes house-finding easy, sharp sharp — no long story." },
  { id: 3, background: "/Images/House-8.jpg", title: "Stress-Free Renting Starts With", brand: "ARCE Housing Agency", desc: "We don clear road for you. Verified houses, affordable prices — no hidden wahala." },
  { id: 4, background: "/Images/House-12.jpg", title: "Your Ideal Home Is Just Around the Corner —", brand: "ARCE Housing Agency", desc: "Short stay or long lease, ARCE get you covered. Just pick, pay, and pack in with ease." },
  { id: 5, background: "/Images/House-13.jpg", title: "Apartments You Can Trust, From", brand: "ARCE Housing Agency", desc: "Say bye-bye to fake listings. What you see is what you get — trusted landlords, clear prices, real homes." },
];

const Hero = () => {
  return (
    <section className="w-full mt-6 px-4 md:px-10">
      <Swiper
        modules={[Navigation, Pagination, EffectFade, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        loop
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={1000}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        className="rounded-[40px] overflow-hidden"
      >
        {heroSlides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div
              className="relative h-[50vw] sm:h-[40vw] md:h-[35vw] min-h-[250px] sm:min-h-[300px] md:min-h-[320px] bg-cover bg-center flex items-end"
              style={{ backgroundImage: `url(${slide.background})` }}
            >
              {/* overlay */}
              <div className="absolute inset-0 bg-black/50" />
              
              {/* content */}
              <div
                className="relative z-10 max-w-[600px] text-white p-4 sm:p-6 md:p-12"
                style={{ animation: "fadeUp 1s ease forwards" }}
              >
                <h2 className="font-medium text-[clamp(18px,4vw,46px)] sm:text-[clamp(20px,3.5vw,46px)] md:text-[clamp(24px,3.5vw,46px)] leading-tight">
                  {slide.title} <span className="font-semibold">{slide.brand}</span>
                </h2>
                <p className="mt-2 sm:mt-4 text-xs sm:text-sm md:text-base text-gray-200 hidden sm:block">
                  {slide.desc}
                </p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <style jsx global>{`
        @keyframes fadeUp {
          0% { opacity: 0; transform: translateY(40px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        .swiper-button-next, .swiper-button-prev { color: #13118a; font-weight: 800; }
        .swiper-pagination-bullet { background: ##a09ff5; }
      `}</style>
    </section>
  );
};

export default Hero;