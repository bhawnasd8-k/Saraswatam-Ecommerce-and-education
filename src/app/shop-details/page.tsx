"use client";

import Link from "next/link";
import Breadcrumb from "@/app/components/common/Breadcrumb";
import RelatedProducts from "../components/RelatedProducts";
import "./shop-details.css";

export default function Shopdetail() {
  return (
    <>
      {/* Breadcrumb Section */}
      <Breadcrumb title="Shop Details" />

      {/* Shop Details Section Start */}
      <section className="shop-details-section fix section-padding">
        <div className="container">
          <div className="shop-details-wrapper">
            <div className="row g-4">
              <div className="col-lg-5 col-md-5">
                <div className="shop-details-image">
                  <div className="tab-content">
                    <div
                      id="thumb1"
                      className="tab-pane fade show active"
                    >
                      <div className="shop-details-thumb">
                        <img
                          src="/img/book/01.png"
                          alt="img"
                        />
                      </div>
                    </div>

                  </div>

                  {/* <ul className="nav">
                    <li className="nav-item">
                      <a
                        href="#thumb1"
                        data-bs-toggle="tab"
                        className="nav-link active"
                      >
                        <img
                          src="/img/shop-details/sm-1.png"
                          alt="img"
                        />
                      </a>
                    </li>

                    <li className="nav-item">
                      <a
                        href="#thumb2"
                        data-bs-toggle="tab"
                        className="nav-link"
                      >
                        <img
                          src="/img/shop-details/sm-2.png"
                          alt="img"
                        />
                      </a>
                    </li>

                    <li className="nav-item">
                      <a
                        href="#thumb3"
                        data-bs-toggle="tab"
                        className="nav-link"
                      >
                        <img
                          src="/img/shop-details/sm-3.png"
                          alt="img"
                        />
                      </a>
                    </li>

                    <li className="nav-item">
                      <a
                        href="#thumb4"
                        data-bs-toggle="tab"
                        className="nav-link"
                      >
                        <img
                          src="/img/shop-details/sm-4.png"
                          alt="img"
                        />
                      </a>
                    </li>

                    <li className="nav-item">
                      <a
                        href="#thumb5"
                        data-bs-toggle="tab"
                        className="nav-link"
                      >
                        <img
                          src="/img/shop-details/sm-5.png"
                          alt="img"
                        />
                      </a>
                    </li>
                  </ul> */}
                </div>
              </div>

              <div className="col-lg-7 col-md-7">
                <div className="shop-details-content">
                  <div className="title-wrapper">
                    <h2>Sanskrit Sahchar</h2>
                    <div className="view-inside-actions-group">
                      <button
                        type="button"
                        className="theme-btn view-inside-btn"
                        onClick={() => window.open("/pdf/book.pdf", "_blank")}
                      >
                        View Inside
                      </button>

                      <div className="icon-box mobile-only-icon-box">
                        <a href="#" className="icon">
                          <i className="far fa-heart"></i>
                        </a>

                        <a href="#" className="icon-2">
                          <img
                            src="/img/icon/shuffle.svg"
                            alt="svg-icon"
                          />
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="star">
                    <a href="#">
                      <i className="fas fa-star"></i>
                    </a>

                    <a href="#">
                      <i className="fas fa-star"></i>
                    </a>

                    <a href="#">
                      <i className="fas fa-star"></i>
                    </a>

                    <a href="#">
                      <i className="fas fa-star"></i>
                    </a>

                    <a href="#">
                      <i className="fa-regular fa-star"></i>
                    </a>

                    <span className="fw-bold">(1 Customer Reviews)</span>
                  </div>

                  <p>
                   संस्कृत व्याकरण के विषय में कोई बात मौलिक कहना कठिन है, किन्तु विषय वस्तु के प्रतिपादन में अपनायी शैली के कारण कुछ नवीनता, सुगमता और रोचकता लाई जा सकती है। व्याकरण जैसा नीरस विषय छात्रों के लिए सरल सुगम, बोधगम्य तथा परीक्षापयोगी हो इसी तथ्य को ध्यान में रखकर प्रस्तुत पुस्तक की रचना की गई है संस्कृत व्याकरण के विषय में कोई बात मौलिक कहना कठिन है, किन्तु विषय वस्तु के प्रतिपादन में अपनायी शैली के कारण कुछ नवीनता, सुगमता और रोचकता लाई जा सकती है। व्याकरण जैसा नीरस विषय छात्रों के लिए सरल सुगम, बोधगम्य तथा परीक्षापयोगी हो इसी तथ्य को ध्यान में रखकर प्रस्तुत पुस्तक की रचना की गई है।.

                  </p>

                 <div className="price-list d-flex align-items-center gap-2">
  <h3 className="mb-0">₹108</h3>
  <del className="text-muted">₹149</del>
  <span className="badge bg-danger">27% OFF</span>
</div>

                  <div className="cart-wrapper">
                    <div className="quantity-basket">
                      <p className="qty">
                        <button
                          className="qtyminus"
                          aria-hidden="true"
                        >
                          −
                        </button>

                        <input
                          type="number"
                          name="qty"
                          id="qty2"
                          min="1"
                          max="10"
                          step="1"
                          defaultValue={1}
                        />

                        <button
                          className="qtyplus"
                          aria-hidden="true"
                        >
                          +
                        </button>
                      </p>
                    </div>

                    <button
                      type="button"
                      className="theme-btn"
                      onClick={() => window.open("/pdf/book.pdf", "_blank")}
                    >
                      Buy Now
                    </button>

                    {/* Read More Modal */}
                    <div
                      className="modal fade"
                      id="readMoreModal"
                      tabIndex={-1}
                      aria-labelledby="readMoreModalLabel"
                      aria-hidden="true"
                    >
                      <div className="modal-dialog">
                        <div className="modal-content">
                          <div
                            className="modal-body"
                            style={{
                              backgroundImage:
                                "url(/img/popupBg.png)",
                            }}
                          >
                            <div className="close-btn">
                              <button
                                type="button"
                                className="btn-close"
                                data-bs-dismiss="modal"
                                aria-label="Close"
                              ></button>
                            </div>

                            <div className="readMoreBox">
                              <div className="content">
                                <h3 id="readMoreModalLabel">
                                  The Role Of Book
                                </h3>

                                <p>
                                  Educating the Public <br />
                                  Political books play a crucial role in
                                  educating the public about political
                                  theories, historical events, policies,
                                  and the workings of governments.
                                  <br />
                                  <br />
                                  Shaping Public Opinion <br />
                                  Authors of political books often aim
                                  to influence public opinion by
                                  presenting arguments and perspectives.
                                  <br />
                                  <br />
                                  Documenting History <br />
                                  Political books serve as valuable
                                  records of historical events and
                                  political movements.
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <a href="#" className="theme-btn">
                      <i className="fa-solid fa-basket-shopping"></i>
                      Add To Cart
                    </a>

                    <div className="icon-box desktop-only-icon-box">
                      <a href="#" className="icon">
                        <i className="far fa-heart"></i>
                      </a>

                      <a href="#" className="icon-2">
                        <img
                          src="/img/icon/shuffle.svg"
                          alt="svg-icon"
                        />
                      </a>
                    </div>
                  </div>

                 <div className="category-box">
  <div className="row">

    {/* Row 1 */}

    <div className="col-lg-4 col-md-6 mb-3">
      <div className="info-item">
        <span className="fw-bold">ISBN:</span> NO
      </div>
    </div>

    <div className="col-lg-4 col-md-6 mb-3">
      <div className="info-item">
        <span className="fw-bold">Author:</span> आचार्य राधामोहन उपाध्याय
      </div>
    </div>

    <div className="col-lg-4 col-md-6 mb-3">
      <div className="info-item">
        <span className="fw-bold">Total page:</span> 416
      </div>
    </div>

    {/* Row 2 */}

    <div className="col-lg-4 col-md-6 mb-3">
      <div className="info-item">
        <span className="fw-bold">Category:</span> Kids Toys
      </div>
    </div>

    <div className="col-lg-4 col-md-6 mb-3">
      <div className="info-item">
        <span className="fw-bold">Publisher:</span> स्टुडेण्ट्स फ्रेण्ड्स, पटना
      </div>
    </div>

    <div className="col-lg-4 col-md-6 mb-3">
      <div className="info-item">
        <span className="fw-bold">Language:</span> SANSKRIT
      </div>
    </div>

    {/* Row 3 */}

    <div className="col-lg-4 col-md-6 mb-3">
      <div className="info-item">
        <span className="fw-bold">Publish Years:</span> 2018
      </div>
    </div>

    <div className="col-lg-4 col-md-6 mb-3">
      <div className="info-item">
        <span className="fw-bold">Item Code:</span> 003-SHP-0002-VP
      </div>
    </div>

  </div>
</div>

                  <div className="box-check">
                    <div className="check-list">
                      <ul>
                        <li>
                          <i className="fa-solid fa-check"></i>
                          Free Shiping above 5000 Rs 
                        </li>

                        <li>
                          <i className="fa-solid fa-check"></i>
                         10 Days Replacement  
                        </li>
                      </ul>

                      <ul>
                        <li>
                          <i className="fa-solid fa-check"></i>
                          Up to 30% Discount at Bulk Purchase 
                        </li>

                        <li>
                          <i className="fa-solid fa-check"></i>
                          Safe & Secure online shopping
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="social-icon">
                    <h6>Also Available On:</h6>

                    
                    <a href="https://www.amazon.com/">
                      <img
                        src="/img/amazon.png"
                        alt="amazon"
                      />
                    </a>

                    
                  </div>
                </div>
              </div>
            </div>
   <div className="single-tab section-padding pb-0">
                    <ul className="nav mb-5" role="tablist">
                        <li className="nav-item" role="presentation">
                            <a href="#description" data-bs-toggle="tab" className="nav-link ps-0 active"
                                aria-selected="true" role="tab">
                                <h6>Description</h6>
                            </a>
                        </li>
                        <li className="nav-item" role="presentation">
                            <a href="#additional" data-bs-toggle="tab" className="nav-link" aria-selected="false"
                                tabIndex={-1} role="tab">
                                <h6>Additional Information </h6>
                            </a>
                        </li>
                        <li className="nav-item" role="presentation">
                            <a href="#review" data-bs-toggle="tab" className="nav-link" aria-selected="false" tabIndex={-1}
                                role="tab">
                                <h6>reviews (3)</h6>
                            </a>
                        </li>
                    </ul>
                    <div className="tab-content">
                        <div id="description" className="tab-pane fade show active" role="tabpanel">
                            <div className="description-items">
                                <p>
                                    संस्कृत व्याकरण के विषय में कोई बात मौलिक कहना कठिन है, किन्तु विषय वस्तु के प्रतिपादन में अपनायी शैली के कारण कुछ नवीनता, सुगमता और रोचकता लाई जा सकती है। व्याकरण जैसा नीरस विषय छात्रों के लिए सरल सुगम, बोधगम्य तथा परीक्षापयोगी हो इसी तथ्य को ध्यान में रखकर प्रस्तुत पुस्तक की रचना की गई है।.                                    संस्कृत व्याकरण के विषय में कोई बात मौलिक कहना कठिन है, किन्तु विषय वस्तु के प्रतिपादन में अपनायी शैली के कारण कुछ नवीनता, सुगमता और रोचकता लाई जा सकती है। व्याकरण जैसा नीरस विषय छात्रों के लिए सरल सुगम, बोधगम्य तथा परीक्षापयोगी हो इसी तथ्य को ध्यान में रखकर प्रस्तुत पुस्तक की रचना की गई है।.
                                    संस्कृत व्याकरण के विषय में कोई बात मौलिक कहना कठिन है, किन्तु विषय वस्तु के प्रतिपादन में अपनायी शैली के कारण कुछ नवीनता, सुगमता और रोचकता लाई जा सकती है। व्याकरण जैसा नीरस विषय छात्रों के लिए सरल सुगम, बोधगम्य तथा परीक्षापयोगी हो इसी तथ्य को ध्यान में रखकर प्रस्तुत पुस्तक की रचना की गई है।.
                                    संस्कृत व्याकरण के विषय में कोई बात मौलिक कहना कठिन है, किन्तु विषय वस्तु के प्रतिपादन में अपनायी शैली के कारण कुछ नवीनता, सुगमता और रोचकता लाई जा सकती है। व्याकरण जैसा नीरस विषय छात्रों के लिए सरल सुगम, बोधगम्य तथा परीक्षापयोगी हो इसी तथ्य को ध्यान में रखकर प्रस्तुत पुस्तक की रचना की गई है।.

                                </p>
                            </div>
                        </div>
                        <div id="additional" className="tab-pane fade" role="tabpanel">
                            <div className="table-responsive">
                                <table className="table table-bordered">
                                    <tbody>
    <tr>
        <td className="text-1">ISBN</td>
        <td className="text-2">978-XXXXXXXXXX</td>
    </tr>
    <tr>
        <td className="text-1">Author</td>
        <td className="text-2">Author Name</td>
    </tr>
    <tr>
        <td className="text-1">Publication</td>
        <td className="text-2">Publication Name</td>
    </tr>
    <tr>
        <td className="text-1">Language</td>
        <td className="text-2">English</td>
    </tr>
    <tr>
        <td className="text-1">Year</td>
        <td className="text-2">2026</td>
    </tr>
    <tr>
        <td className="text-1">Total Page Number</td>
        <td className="text-2">330 Pages</td>
    </tr>
    <tr>
        <td className="text-1">Cover</td>
        <td className="text-2">Hard Bound / Paperback</td>
    </tr>
    <tr>
        <td className="text-1">Dimensions (Height × Width)</td>
        <td className="text-2">24 × 16 cm</td>
    </tr>
    <tr>
        <td className="text-1">Weight (Gram)</td>
        <td className="text-2">450 g</td>
    </tr>
    <tr>
        <td className="text-1">Delivery</td>
        <td className="text-2">Available from India to Worldwide</td>
    </tr>
    <tr>
        <td className="text-1">Select Delivery Location</td>
        <td className="text-2">
            <input
                type="text"
                className="form-control"
                placeholder="Enter Pin Code"
            />
        </td>
    </tr>
    <tr>
        <td className="text-1">Description</td>
        <td className="text-2">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. This book
            provides comprehensive information and valuable insights for readers.
        </td>
    </tr>
</tbody>
                                </table>
                            </div>
                        </div>
                        <div id="review" className="tab-pane fade" role="tabpanel">
                            <div className="review-items">
                                <div className="review-wrap-area d-flex gap-4">
                                    <div className="review-thumb">
                                        <img src="/img/testimonial/01.jpg" alt="img"/>
                                    </div>
                                    <div className="review-content">
                                        <div
                                            className="head-area d-flex flex-wrap gap-2 align-items-center justify-content-between">
                                            <div className="cont">
                                                <h5><a href="news-details.html">Ragini yadav</a></h5>
                                                <span>February 10, 2024 at 2:37 pm</span>
                                            </div>
                                            <div className="star">
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-regular fa-star"></i>
                                            </div>
                                        </div>
                                        <p className="mt-30 mb-4">
                                           IT IS SO NICE BOOK AND WORTH IT.
                                        </p>
                                    </div>
                                </div>
                                <div className="review-title mt-5 py-15 mb-30">
                                    <h4>Your Rating*</h4>
                                    <div className="rate-now d-flex align-items-center">
                                        <p>Your Rating*</p>
                                        <div className="star">
                                            <i className="fa-light fa-star"></i>
                                            <i className="fa-light fa-star"></i>
                                            <i className="fa-light fa-star"></i>
                                            <i className="fa-light fa-star"></i>
                                            <i className="fa-light fa-star"></i>
                                        </div>
                                    </div>
                                </div>
                                <div className="review-form">
                                    <form action="#" id="contact-form" method="POST">
                                        <div className="row g-4">
                                            <div className="col-lg-6">
                                                <div className="form-clt">
                                                    <span>Your Name*</span>
                                                    <input type="text" name="name" id="name" placeholder="Your Name"/>
                                                </div>
                                            </div>
                                            <div className="col-lg-6">
                                                <div className="form-clt">
                                                    <span>Your Email*</span>
                                                    <input type="text" name="email" id="email" placeholder="Your Email"/>
                                                </div>
                                            </div>
                                            <div className="col-lg-12 wow fadeInUp animated" data-wow-delay=".8">
                                                <div className="form-clt">
                                                    <span>Message*</span>
                                                    <textarea name="message" id="message"
                                                        placeholder="Write Message"></textarea>
                                                </div>
                                            </div>
                                            <div className="col-lg-12 wow fadeInUp animated" data-wow-delay=".9">
                                                <div className="form-check d-flex gap-2 from-customradio">
                                                    <input type="checkbox" className="form-check-input"
                                                        name="flexRadioDefault" id="flexRadioDefault12"/>
                                                    <label className="form-check-label" htmlFor="flexRadioDefault12">
                                                        i accept your terms & conditions
                                                    </label>
                                                </div>
                                                <button type="submit" className="theme-btn">
                                                    Submit now
                                                </button>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
           
          </div>
        </div>
      </section>
     

       {/* <section className="top-ratting-book-section fix section-padding pt-0">
        <div className="container">
            <div className="section-title text-center">
                <h2 className="mb-3 wow fadeInUp" data-wow-delay=".3s">Related Products</h2>
                <p className="wow fadeInUp" data-wow-delay=".5s">
                    Interdum et malesuada fames ac ante ipsum primis in faucibus. <br/> Donec at nulla nulla. Duis
                    posuere ex lacus
                </p>
            </div>
            <div className="swiper book-slider">
                <div className="swiper-wrapper">
                    <div className="swiper-slide">
                        <div className="shop-box-items style-2">
                            <div className="book-thumb center">
                                <a href="shop-details"><img src="/img/book/01.png" alt="img"/></a>
                                <ul className="post-box">
                                    <li>
                                        Hot
                                    </li>
                                    <li>
                                        -30%
                                    </li>
                                </ul>
                                <ul className="shop-icon d-grid justify-content-center align-items-center">
                                    <li>
                                        <a href="shop-cart.html"><i className="far fa-heart"></i></a>
                                    </li>
                                </ul>
                                <ul className="shop-icon d-grid justify-content-center align-items-center">
                                    <li>
                                        <a href="shop-cart.html"><i className="far fa-heart"></i></a>
                                    </li>
                                    <li>
                                        <a href="shop-cart.html">

                                            <img className="icon" src="/img/icon/shuffle.svg" alt="svg-icon"/>
                                        </a>
                                    </li>
                                    <li>
                                        <a href="shop-details.html"><i className="far fa-eye"></i></a>
                                    </li>
                                </ul>
                            </div>
                            <div className="shop-content">
                                <h5> Design Low Book </h5>
                                <h3><a href="shop-details.html">Simple Things You To <br/> Save BOOK</a></h3>
                                <ul className="price-list">
                                    <li> ₹30.00</li>
                                    <li>
                                        <del> ₹39.99</del>
                                    </li>
                                </ul>
                                <ul className="author-post">
                                    <li className="authot-list">
                                        <span className="thumb">
                                            <img src="/img/testimonial/client-1.png" alt="img"/>
                                        </span>
                                        <span className="content">Wilson</span>
                                    </li>

                                    <li className="star">
                                        <i className="fa-solid fa-star"></i>
                                        <i className="fa-solid fa-star"></i>
                                        <i className="fa-solid fa-star"></i>
                                        <i className="fa-solid fa-star"></i>
                                        <i className="fa-regular fa-star"></i>
                                    </li>
                                </ul>
                            </div>
                            <div className="shop-button">
                                <a href="shop-details.html" className="theme-btn"><i
                                        className="fa-solid fa-basket-shopping"></i> Add To Cart</a>
                            </div>
                        </div>
                    </div>
                    <div className="swiper-slide">
                        <div className="shop-box-items style-2">
                            <div className="book-thumb center">
                                <a href="shop-details"><img src="/img/book/02.png" alt="img"/></a>
                                <ul className="shop-icon d-grid justify-content-center align-items-center">
                                    <li>
                                        <a href="shop-cart.html"><i className="far fa-heart"></i></a>
                                    </li>
                                    <li>
                                        <a href="shop-cart.html">

                                            <img className="icon" src="/img/icon/shuffle.svg" alt="svg-icon"/>
                                        </a>
                                    </li>
                                    <li>
                                        <a href="shop-details.html"><i className="far fa-eye"></i></a>
                                    </li>
                                </ul>
                            </div>
                            <div className="shop-content">
                                <h5> Design Low Book </h5>
                                <h3><a href="shop-details.html">How Deal With Very <br/> Bad BOOK</a></h3>
                                <ul className="price-list">
                                    <li> ₹30.00</li>
                                    <li>
                                        <del> ₹39.99</del>
                                    </li>
                                </ul>
                                <ul className="author-post">
                                    <li className="authot-list">
                                        <span className="thumb">
                                            <img src="/img/testimonial/client-2.png" alt="img"/>
                                        </span>
                                        <span className="content">Alexander</span>
                                    </li>

                                    <li className="star">
                                        <i className="fa-solid fa-star"></i>
                                        <i className="fa-solid fa-star"></i>
                                        <i className="fa-solid fa-star"></i>
                                        <i className="fa-solid fa-star"></i>
                                        <i className="fa-regular fa-star"></i>
                                    </li>
                                </ul>
                            </div>
                            <div className="shop-button">
                                <a href="shop-details.html" className="theme-btn"><i
                                        className="fa-solid fa-basket-shopping"></i> Add To Cart</a>
                            </div>
                        </div>
                    </div>
                    <div className="swiper-slide">
                        <div className="shop-box-items style-2">
                            <div className="book-thumb center">
                                <a href="shop-details"><img src="/img/book/03.png" alt="img"/></a>
                                <ul className="shop-icon d-grid justify-content-center align-items-center">
                                    <li>
                                        <a href="shop-cart.html"><i className="far fa-heart"></i></a>
                                    </li>
                                    <li>
                                        <a href="shop-cart.html">

                                            <img className="icon" src="/img/icon/shuffle.svg" alt="svg-icon"/>
                                        </a>
                                    </li>
                                    <li>
                                        <a href="shop-details.html"><i className="far fa-eye"></i></a>
                                    </li>
                                </ul>
                            </div>
                            <div className="shop-content">
                                <h5> Design Low Book </h5>
                                <h3><a href="shop-details.html">Qple GPad With Retina <br/> Sisplay</a></h3>
                                <ul className="price-list">
                                    <li> ₹30.00</li>
                                    <li>
                                        <del> ₹39.99</del>
                                    </li>
                                </ul>
                                <ul className="author-post">
                                    <li className="authot-list">
                                        <span className="thumb">
                                            <img src="/img/testimonial/client-3.png" alt="img"/>
                                        </span>
                                        <span className="content">Esther</span>
                                    </li>

                                    <li className="star">
                                        <i className="fa-solid fa-star"></i>
                                        <i className="fa-solid fa-star"></i>
                                        <i className="fa-solid fa-star"></i>
                                        <i className="fa-solid fa-star"></i>
                                        <i className="fa-regular fa-star"></i>
                                    </li>
                                </ul>
                            </div>
                            <div className="shop-button">
                                <a href="shop-details.html" className="theme-btn"><i
                                        className="fa-solid fa-basket-shopping"></i> Add To Cart</a>
                            </div>
                        </div>
                    </div>
                    <div className="swiper-slide">
                        <div className="shop-box-items style-2">
                            <div className="book-thumb center">
                                <a href="shop-details"><img src="/img/book/04.png" alt="img"/></a>
                                <ul className="post-box">
                                    <li>
                                        Hot
                                    </li>
                                </ul>
                                <ul className="shop-icon d-grid justify-content-center align-items-center">
                                    <li>
                                        <a href="shop-cart.html"><i className="far fa-heart"></i></a>
                                    </li>
                                    <li>
                                        <a href="shop-cart.html">

                                            <img className="icon" src="/img/icon/shuffle.svg" alt="svg-icon"/>
                                        </a>
                                    </li>
                                    <li>
                                        <a href="shop-details.html"><i className="far fa-eye"></i></a>
                                    </li>
                                </ul>
                            </div>
                            <div className="shop-content">
                                <h5> Design Low Book </h5>
                                <h3><a href="shop-details.html">Qple GPad With Retina <br/> Sisplay</a></h3>
                                <ul className="price-list">
                                    <li> ₹30.00</li>
                                    <li>
                                        <del> ₹39.99</del>
                                    </li>
                                </ul>
                                <ul className="author-post">
                                    <li className="authot-list">
                                        <span className="thumb">
                                            <img src="/img/testimonial/client-4.png" alt="img"/>
                                        </span>
                                        <span className="content">Hawkins</span>
                                    </li>

                                    <li className="star">
                                        <i className="fa-solid fa-star"></i>
                                        <i className="fa-solid fa-star"></i>
                                        <i className="fa-solid fa-star"></i>
                                        <i className="fa-solid fa-star"></i>
                                        <i className="fa-regular fa-star"></i>
                                    </li>
                                </ul>
                            </div>
                            <div className="shop-button">
                                <a href="shop-details.html" className="theme-btn"><i
                                        className="fa-solid fa-basket-shopping"></i> Add To Cart</a>
                            </div>
                        </div>
                    </div>
                    <div className="swiper-slide">
                        <div className="shop-box-items style-2">
                            <div className="book-thumb center">
                                <a href="shop-details"><img src="/img/book/05.png" alt="img"/></a>
                                <ul className="shop-icon d-grid justify-content-center align-items-center">
                                    <li>
                                        <a href="shop-cart.html"><i className="far fa-heart"></i></a>
                                    </li>
                                    <li>
                                        <a href="shop-cart.html">

                                            <img className="icon" src="/img/icon/shuffle.svg" alt="svg-icon"/>
                                        </a>
                                    </li>
                                    <li>
                                        <a href="shop-details.html"><i className="far fa-eye"></i></a>
                                    </li>
                                </ul>
                            </div>
                            <div className="shop-content">
                                <h5> Design Low Book </h5>
                                <h3><a href="shop-details.html">Simple Things You To <br/> Save BOOK</a></h3>
                                <ul className="price-list">
                                    <li> ₹30.00</li>
                                    <li>
                                        <del> ₹39.99</del>
                                    </li>
                                </ul>
                                <ul className="author-post">
                                    <li className="authot-list">
                                        <span className="thumb">
                                            <img src="/img/testimonial/client-5.png" alt="img"/>
                                        </span>
                                        <span className="content">(Author) Albert</span>
                                    </li>

                                    <li className="star">
                                        <i className="fa-solid fa-star"></i>
                                        <i className="fa-solid fa-star"></i>
                                        <i className="fa-solid fa-star"></i>
                                        <i className="fa-solid fa-star"></i>
                                        <i className="fa-regular fa-star"></i>
                                    </li>
                                </ul>
                            </div>
                            <div className="shop-button">
                                <a href="shop-details.html" className="theme-btn"><i
                                        className="fa-solid fa-basket-shopping"></i> Add To Cart</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section> */}

<RelatedProducts/>

    </>
  );
}