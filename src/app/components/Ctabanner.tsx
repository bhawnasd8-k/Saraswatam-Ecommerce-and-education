"use client";

import Image from "next/image";

export default function CtaBannerSection() {
  return (
    <section className="cta-banner-section py-5"> 
      <div className="">
        <div className="rounded-4 shadow overflow-hidden">
          <Image
            src="/img/bannerss/banner001.png"
            alt="Book Banner"
            width={1620}
            height={400}
            priority
            className="img-fluid w-100 h-auto"
          />
        </div>
      </div>
    </section>
  );
}