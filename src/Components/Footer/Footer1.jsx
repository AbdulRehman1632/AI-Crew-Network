import { useEffect } from "react";
import { Link } from "react-router-dom";
import loadBackgroudImages from "../Common/loadBackgroudImages";

const Footer1 = () => {

  useEffect(() => {
    loadBackgroudImages();
  }, []);

  return (
    <div>
      {/* CTA Section */}
      <section className="cta-section section-bg section-padding pb-0">
        <div className="rokect-shape float-bob-y">
          <img src="/assets/img/rokect.png" alt="img" />
        </div>
        <div className="container">
          <div
            className="cta-wrapper bg-cover"
            data-background="/assets/img/cta-bg.jpg"
          >
            <div
              className="cta-img wow img-custom-anim-left"
              data-wow-duration="1.5s"
              data-wow-delay="0.3s"
            >
              <img
                src="https://res.cloudinary.com/dm7vadqc9/image/upload/v1762430076/cta-img_y5xvrg.png"
                alt="img"
              />
            </div>
            <h2 className="wow fadeInUp" data-wow-delay=".3s">
              Stay Connected With <br /> Cutting-Edge IT
            </h2>
            <div className="main-button wow fadeInUp" data-wow-delay=".5s">
              <Link to="/contact">
                <span className="theme-btn">TALK TO A SPECIALIST</span>
                <span className="arrow-btn">
                  <i className="bi bi-arrow-right"></i>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <section className="footer-section footer-bg fix">
        <div className="container">
          <div className="footer-widgets-wrapper">
            <div className="row">
              {/* About Section */}
              <div
                className="col-xl-3 col-lg-4 col-md-6 wow fadeInUp"
                data-wow-delay=".2s"
              >
                <div className="single-footer-widget">
                  <div className="widget-head">
                    <a href="/">
                      <img src="https://res.cloudinary.com/dm7vadqc9/image/upload/v1762527398/image-171x44_a0j6bw.png" alt="img" />
                    </a>
                  </div>
                  <div className="footer-content">
                    <p>
                      AI Crew Network blends innovation with technology to help
                      businesses grow, scale, and stay ahead in the digital era.
                    </p>
                    <div className="social-icon d-flex align-items-center">
                      <a href="#"><i className="bi bi-facebook"></i></a>
                      <a href="#"><i className="bi bi-twitter"></i></a>
                      <a href="#"><i className="bi bi-youtube"></i></a>
                      <a href="#"><i className="bi bi-linkedin"></i></a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Links */}
              <div
                className="col-xl-3 col-lg-4 col-md-6 ps-lg-5 wow fadeInUp"
                data-wow-delay=".4s"
              >
                <div className="single-footer-widget">
                  <div className="widget-head">
                    <h3>Quick Links</h3>
                  </div>
                  <ul className="list-area">
                    <li>
                      <Link to="/about">
                        <i className="bi bi-arrow-right"></i> About Digtek
                      </Link>
                    </li>
                    <li>
                      <Link to="/service">
                        <i className="bi bi-arrow-right"></i> Our Services
                      </Link>
                    </li>
                    {/* <li>
                      <Link to="/blog">
                        <i className="bi bi-arrow-right"></i> Our Blogs
                      </Link>
                    </li>
                    <li>
                      <Link to="/faq">
                        <i className="bi bi-arrow-right"></i> FAQs
                      </Link>
                    </li> */}
                    <li>
                      <Link to="/contact">
                        <i className="bi bi-arrow-right"></i> Contact Us
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Contact Section */}
              <div
                className="col-xl-3 col-lg-4 col-md-6 ps-xl-5 wow fadeInUp"
                data-wow-delay=".8s"
              >
                <div className="single-footer-widget">
                  <div className="widget-head">
                    <h3>Contact Us</h3>
                  </div>
                  <div className="footer-content">
                    <ul className="contact-info">
                      <li>
                        <i className="fa-regular fa-envelope"></i>
                        <a href="mailto:info@digtek.com"> aicrewnetwork@gmail.com </a>
                      </li>
                      <li>
                        <i className="fa-solid fa-phone-volume"></i>
                        <a href="tel:+2086660112">(021) 34382027 </a>
                      </li>
                    </ul>
                    <div className="footer-input">
                      <input
                        type="email"
                        id="email2"
                        placeholder="Your email address"
                      />
                      <button className="newsletter-btn" type="submit">
                        <i className="bi bi-arrow-right"></i>
                      </button>
                    </div>
                    {/* <div className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="flexCheckChecked"
                      />
                      <label
                        className="form-check-label"
                        htmlFor="flexCheckChecked"
                      >
                        I agree to the <a href="#">Privacy Policy.</a>
                      </label>
                    </div> */}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="container">
            <div className="footer-wrapper d-flex align-items-center justify-content-between">
              <p className="wow fadeInLeft color-2" data-wow-delay=".3s">
                © {new Date().getFullYear()} All Rights Reserved by AR
              </p>
              <ul
                className="footer-menu wow fadeInRight"
                data-wow-delay=".5s"
              >
                <li>
                  <a href="#">Terms & Conditions</a>
                </li>
                <li>
                  <a href="#">Privacy Policy</a>
                </li>
              </ul>
            </div>
          </div>
          <a href="#" id="scrollUp" className="scroll-icon">
            <i className="bi bi-arrow-up"></i>
          </a>
        </div>
      </section>
    </div>
  );
};

export default Footer1;
