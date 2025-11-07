
const ContactInfo2 = () => {
    return (
        <div>
        <section className="contact-info-section fix section-padding">
            <div className="container">
                <div className="row g-4">
                    <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".3s">
                        <div className="contact-info-items text-center active">
                            <div className="icon">
                            <i className="bi bi-geo-alt-fill"></i>
                            </div>
                            <div className="content">
                                <h3>Our Address</h3>
                                <p>
                                    Plot 43 B, Sindhi Muslim Cooperative Housing Society <br /> Block B Sindhi Muslim CHS
                                            (SMCHS), Karachi
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".5s">
                        <div className="contact-info-items text-center">
                            <div className="icon">
                            <i className="bi bi-envelope-fill"></i>
                            </div>
                            <div className="content">
                                <h3><a href="mailto:aicrewnetwork@gmail.com">aicrewnetwork@gmail.com</a></h3>
                                <p>
                                    Email us anytime for anykind <br/>
                                    of query.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".7s">
                        <div className="contact-info-items text-center">
                            <div className="icon">
                            <i className="bi bi-telephone-fill"></i>
                            </div>
                            <div className="content">
                                <h3><a href="tel:02134382027">(021) 34382027</a></h3>
                                <p>
                                    Call us any kind support, we <br/>
                                    will wait for it.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section className="contact-section-33 fix section-padding pt-0">
            <div className="container">
                <div className="contact-wrapper-2">
                    <div className="row g-4 align-items-center">
                        <div className="col-lg-6">
                            <div className="map-items">
                                <div className="googpemap">
                                    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3620.1647084073184!2d67.05268767586773!3d24.858223545346043!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33e8d00000001%3A0x98fec5ec94d4b342!2sThe%20Crew%20Films!5e0!3m2!1sen!2sus!4v1762528179421!5m2!1sen!2sus" loading="lazy" ></iframe>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6">
  <div className="contact-content">
    <h2>Ready to Get Started?</h2>
    <p>
      Let’s turn your ideas into impact. Whether you need AI automation, web development, or creative branding, our team is ready to help you achieve measurable results. Fill out the form below, and we’ll get in touch to discuss your goals and create the perfect solution for your business.
    </p>
    <form id="contact-form" className="contact-form-items">
      <div className="row g-4">
        <div className="col-lg-6 wow fadeInUp" data-wow-delay=".3s">
          <div className="form-clt">
            <span>Your Name*</span>
            <input type="text" name="name" id="name" placeholder="Your Name" />
          </div>
        </div>
        <div className="col-lg-6 wow fadeInUp" data-wow-delay=".5s">
          <div className="form-clt">
            <span>Your Email*</span>
            <input type="text" name="email" id="email" placeholder="Your Email" />
          </div>
        </div>
        <div className="col-lg-12 wow fadeInUp" data-wow-delay=".7s">
          <div className="form-clt">
            <span>Write Message*</span>
            <textarea name="message" id="message" placeholder="Write Message"></textarea>
          </div>
        </div>
        <div className="col-lg-7 wow fadeInUp" data-wow-delay=".9s">
          <button type="submit" className="theme-btn">
            Send Message <i className="bi bi-arrow-right"></i>
          </button>
        </div>
      </div>
    </form>
  </div>
</div>

                    </div>
                </div>
            </div>
        </section>           
        </div>
    );
};

export default ContactInfo2;