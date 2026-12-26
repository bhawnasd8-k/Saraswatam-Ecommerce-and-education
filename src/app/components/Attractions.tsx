"use client";


const attractions = [
  {
    id: 1,
    category: "Activities",
    date: "Feb 10, 2024",
    author: "Admin",
    title: "महामहोपाध्याय प्रो॰ उमाशङ्कर शर्मा ‘ऋषि’ (राष्ट्रपति सम्मानित) पूर्व संस्कृत विभागाध्यक्ष पटना विश्वविद्यालय, पटना (बिहार)",
    image: "/img/blog/vlog.png",
  },
  {
    id: 2,
    category: "Activities",
    date: "Feb 10, 2024",
    author: "Admin",
    title: "महामहोपाध्याय प्रो॰ उमाशङ्कर शर्मा ‘ऋषि’ (राष्ट्रपति सम्मानित) पूर्व संस्कृत विभागाध्यक्ष पटना विश्वविद्यालय, पटना (बिहार)",
    image: "/img/blog/vlog.png",
  },
  {
    id: 3,
    category: "Activities",
    date: "Feb 10, 2024",
    author: "Admin",
    title: "महामहोपाध्याय प्रो॰ उमाशङ्कर शर्मा ‘ऋषि’ (राष्ट्रपति सम्मानित) पूर्व संस्कृत विभागाध्यक्ष पटना विश्वविद्यालय, पटना (बिहार)",
    image: "/img/blog/vlog.png",
  },
  {
    id: 4,
    category: "Activities",
    date: "Feb 10, 2024",
    author: "Admin",
    title: "महामहोपाध्याय प्रो॰ उमाशङ्कर शर्मा ‘ऋषि’ (राष्ट्रपति सम्मानित) पूर्व संस्कृत विभागाध्यक्ष पटना विश्वविद्यालय, पटना (बिहार)",
    image: "/img/blog/vlog.png",
  },
];

export default function AttractionsSection() {
  return (
    <section className="news-section fix section-padding section-bg">
      <div className="container">

        <div className="section-title text-center">

          <h2
            className="mb-3 wow fadeInUp"
            data-wow-delay=".3s"
          >
            Our Attractions
          </h2>

          <p
            className="wow fadeInUp"
            data-wow-delay=".5s"
          >
           Stay updated with the latest educational insights, teaching tips, and learning resources.<br></br> Explore articles written by experts to enhance your knowledge and skills.
          </p>

        </div>

        <div className="row">

          {attractions.map((item) => (
            <div
              className="col-xl-3 col-lg-4 col-md-6 wow fadeInUp"
              data-wow-delay=".2s"
              key={item.id}
            >
              <div className="news-card-items">

                <div className="news-image">

                  <img
                    src={item.image}
                    alt="img"
                  />
                    <img
                    src={item.image}
                    alt="img"
                  />

                  <div className="post-box">
                    {item.category}
                  </div>

                </div>

                <div className="news-content">

                  <ul>

                    <li>
                      <i className="fa-light fa-calendar-days"></i>
                      {item.date}
                    </li>

                    <li>
                      <i className="fa-regular fa-user"></i>
                      By {item.author}
                    </li>

                  </ul>

                  <h3>
                    <a href="#">
                      {item.title}
                    </a>
                  </h3>

                  <a
                    href="#"
                    className="theme-btn-2"
                  >
                    Read More{" "}
                    <i className="fa-regular fa-arrow-right-long"></i>
                  </a>

                </div>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}