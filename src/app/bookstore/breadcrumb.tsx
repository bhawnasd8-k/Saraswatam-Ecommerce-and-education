import Link from "next/link";

export default function Breadcrumb() {
  return (
    <section
      className="mcq-banner"
      style={{
        backgroundImage: "url('/img/bannerss/caat.png')",
        backgroundSize: "cover",
        backgroundPosition: "left",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="container">
        <div className="mcq-banner-content">
          <div className="mcq-breadcrumb">
            <Link href="/">Home</Link>
            <span>
              <i className="fa-solid fa-angle-right"></i>
            </span>
            <span>Bookstore</span>
          </div>
        </div>
      </div>
    </section>
  );
}