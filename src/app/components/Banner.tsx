"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

export default function HeroSlider() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const bannerImages = [
    { src: "/img/bannerss/banner003.png", alt: "Saraswatam Banner 1" },
    { src: "/img/bannerss/bannn007.png", alt: "Saraswatam Banner 2" },
    { src: "/img/bannerss/bannerr003.png", alt: "Saraswatam Banner 3" },
  ];

  if (!mounted) {
    return (
      <div className="w-100 position-relative overflow-hidden bg-light" style={{ minHeight: "220px" }}>
        <Image
          src={bannerImages[0].src}
          alt={bannerImages[0].alt}
          width={1920}
          height={800}
          priority
          className="img-fluid w-100 h-auto d-block"
        />
      </div>
    );
  }

  return (
    <div className="hero-banner-wrapper position-relative w-100 overflow-hidden">
      <Swiper
        modules={[Pagination, Autoplay]}
        pagination={{ clickable: true }}
        autoplay={{ delay: 3500, disableOnInteraction: false }}
        loop={false}
        className="w-100"
      >
        {bannerImages.map((banner, index) => (
          <SwiperSlide key={index}>
            <Image
              src={banner.src}
              alt={banner.alt}
              width={1920}
              height={800}
              priority={index === 0}
              className="img-fluid w-100 h-auto d-block"
              style={{ objectFit: "cover" }}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}