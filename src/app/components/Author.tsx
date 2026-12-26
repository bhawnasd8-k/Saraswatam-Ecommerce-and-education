"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const authors = [
  {
    id: 1,
    name: "Esther Howard",
    books: "10 Published Books",
    image: "/img/team/01.jpg",
  },
  {
    id: 2,
    name: "Shikhon Islam",
    books: "07 Published Books",
    image: "/img/team/02.jpg",
  },
  {
    id: 3,
    name: "Kawser Ahmed",
    books: "04 Published Books",
    image: "/img/team/03.jpg",
  },
  {
    id: 4,
    name: "Brooklyn Simmons",
    books: "15 Published Books",
    image: "/img/team/04.jpg",
  },
  {
    id: 5,
    name: "Leslie Alexander",
    books: "05 Published Books",
    image: "/img/team/05.jpg",
  },
  {
    id: 6,
    name: "Guy Hawkins",
    books: "12 Published Books",
    image: "/img/team/06.jpg",
  },
];

export default function FeaturedAuthorSection() {
  return (
    <section className="team-section fix section-padding pt-5 margin-bottom-30">
      <div className="container">
        <div className="section-title text-center mb-4">
          <h2 className="mb-3 wow fadeInUp" data-wow-delay=".3s">
            Featured Teachers
          </h2>

          <p className="wow fadeInUp" data-wow-delay=".5s">
            Find the best teachers near you
          </p>
        </div>

        <Swiper
          modules={[Autoplay]}
          spaceBetween={24}
          slidesPerView={4}
          loop={true}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            320: { slidesPerView: 1, spaceBetween: 16 },
            576: { slidesPerView: 2, spaceBetween: 20 },
            768: { slidesPerView: 3, spaceBetween: 20 },
            992: { slidesPerView: 4, spaceBetween: 24 },
          }}
        >
          {authors.map((author) => (
            <SwiperSlide key={author.id}>
              <div className="team-box-items">
                <div className="team-image">
                  <div className="thumb">
                    <img src={author.image} alt={author.name} />
                  </div>
                </div>

                <div className="team-content text-center">
                  <h6>
                    <a href="#">{author.name}</a>
                  </h6>
                  <p>{author.books}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}