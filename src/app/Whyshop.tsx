"use client";

const features = [
  {
    id: 1,
    image: "/img/icon/store.png",
    title: "Cheap & Best Price in Market",
    colClass: "col-lg-2 col-md-4 col-6",
  },
  {
    id: 2,
    image: "/img/icon/transport.png",
    title: "Free Shipping",
    colClass: "col-lg-2 col-md-4 col-6",
  },
  {
    id: 3,
    image: "/img/icon/delivery-status.png",
    title: "Returns",
    colClass: "col-lg-2 col-md-4 col-6",
  },
  {
    id: 4,
    image: "/img/icon/order.png",
    title: "Genuine Product",
    colClass: "col-lg-3 col-md-6 col-6",
  },
  {
    id: 5,
    image: "/img/icon/anniversary.png",
    title: "Over 10 Years Experience",
    colClass: "col-lg-3 col-md-6 col-12",
  },
];

export default function WhyShopWithUs() {
  return (
    <section className="py-5 bg-light shop_with_us">
      <div className="container">

        {/* Heading */}
        <div className="text-center mb-5">
          <h2 className="fw-bold">
            Why Shop With Us
          </h2>
        </div>
<div className="row g-4 justify-content-center">

  {features.map((item) => (
    <div
      className="col-lg-2 col-md-4 col-sm-6"
      key={item.id}
    >
      <div
        className="bg-info bg-opacity-10 rounded-4 text-center p-4 h-100 d-flex flex-column justify-content-center align-items-center"
        style={{ minHeight: "260px" }}
      >

        <img
          src={item.image}
          alt={item.title}
          className="img-fluid mb-3"
          style={{ width: "90px" }}
        />

        <h6 className="fw-bold mb-0">
          {item.title}
        </h6>

      </div>
    </div>
  ))}

</div>
      </div>
    </section>
  );
}