"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

export default function PartnerSlider() {
 const partners = [
  "/img/partners/amazon.png",
  "/img/partners/black.png",
  "/img/partners/flipcart.png",
  "/img/partners/makeinida.png",
  "/img/partners/p6.png",
  "/img/partners/p1.png",
  "/img/partners/p2.png",
  "/img/partners/p3.png",
  "/img/partners/p4.png",
  "/img/partners/p5.png",
  "/img/partners/prim.png",
  "/img/partners/quality.png",
  "/img/partners/shri.png",
];

  return (
    <section className="p-5 section-bg">
      <div className="container">

     <div className="text-center mb-5">
   

    <h2 className="fw-bold mt-3">
        Our Trusted Partners
    </h2>

    <p className="text-muted">
        Proudly associated with India&apos;s leading publishers,
        educational institutions and marketplaces.
    </p>
</div>

        <Swiper
         slidesPerView={2}
 modules={[Autoplay]}   // ✅ THIS IS MISSING IN YOUR CODE

  spaceBetween={15}
  speed={500}
  loop={false}
  freeMode={true}
  grabCursor={true}
 


    autoplay={{
    delay: 300,
    disableOnInteraction: false,
  }}

          
         breakpoints={{
    0: {
        slidesPerView: 2,
    },
    576: {
        slidesPerView: 3,
    },
    768: {
        slidesPerView: 5,
    },
    992: {
        slidesPerView: 7,
    },
    1200: {
        slidesPerView: 8,
    },
}}
        >
          {partners.map((logo, index) => (
        <SwiperSlide key={index}>
  <div className="px-2">

    <div
      className="bg-white border rounded-4 d-flex align-items-center justify-content-center"
      style={{
        height: "130px",
        transition: "0.3s",
      }}
    >
      <Image
        src={logo}
        alt={`Partner ${index + 1}`}
        width={130}
        height={70}
        className="img-fluid"
        style={{
          // maxWidth: "90%",
          maxHeight: "125px",
          objectFit: "contain",
        }}
      />
    </div>

  </div>
</SwiperSlide>
          ))}
        </Swiper>

        

      </div>
    </section>
  );
}