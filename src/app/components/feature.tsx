"use client";

const features = [
  {
    icon: "icon-icon-8",
    title: "Track your Order",
    text: "Real-Time Tracking",
    delay: ".2s",
  },
  {
    icon: "icon-icon-1",
    title: "Fast Delivery",
    text: "Quick Doorstep Delivery",
    delay: ".4s",
  },
  {
    icon: "icon-icon-4",
    title: "Discount Coupons",
    text: "Exclusive Saving Offers",
    delay: ".6s",
  },
  {
    icon: "icon-icon-4",
    title: "Free E-Gift Voucher",
    text: "Complimentary Gift Voucher",
    delay: ".8s",
  },
];

export default function FeatureSection() {
  return (
    <section className="feature-section fix section-padding">
      <div className="container">
        <div className="feature-wrapper">

          {features.map((item, index) => (
            <div
              className="feature-box-items wow fadeInUp"
              data-wow-delay={item.delay}
              key={index}
            >
              <div className="icon">
                <i className={item.icon}></i>
              </div>

              <div className="content">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}