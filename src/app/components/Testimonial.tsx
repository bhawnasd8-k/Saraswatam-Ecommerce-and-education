"use client";

import { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const testimonials = [
  {
    id: 1,
    text: "I found many useful Sanskrit and academic books on Saraswatam. The website is user-friendly, and the collection is impressive. Highly recommended for students and learners.",
    name: "Ronak Rawat",
    image: "/img/testimonial/01.jpg",
  },
  {
    id: 2,
    text: "Saraswatam has become one of my preferred platforms for educational and Sanskrit resources. The book collection is well-organized and beneficial for both teachers and students.",
    name: "Aditya",
    image: "/img/testimonial/02.jpg",
  },
  {
    id: 3,
    text: "Saraswatam has become one of my preferred platforms for educational and Sanskrit resources. The book collection is well-organized and beneficial for both teachers and students.",
    name: "Navya",
    image: "/img/testimonial/03.jpg",
  },
];

export default function TestimonialSection() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);
  return (
    <section className="testimonial-section fix section-padding pt-4">
      <div className="container">
        <div className="section-title text-left mb-4">
          <h2 className="mb-3 wow fadeInUp" data-wow-delay=".3s">
            What Our Clients Say
          </h2>
        </div>

        <Swiper
          modules={[Autoplay]}
          spaceBetween={20}
          slidesPerView={3}
          loop={false}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            320: { slidesPerView: 1, spaceBetween: 16 },
            640: { slidesPerView: 2, spaceBetween: 16 },
            992: { slidesPerView: 3, spaceBetween: 20 },
            1200: { slidesPerView: 3, spaceBetween: 24 },
          }}
        >
          {testimonials.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="testimonial-card-items">
                <p className="mb-3 text-secondary testimonial-text">
                  &quot;{item.text}&quot;
                </p>

                <div className="client-info-wrapper d-flex align-items-center justify-content-between">
                  <div className="client-info d-flex align-items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="client-img"
                    />
                    <div className="content">
                      <h3 className="client-name">
                        {item.name}
                      </h3>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}