import { Link } from "react-router-dom";
import parse from "html-react-parser";

const WhatWeDo = () => {
  const heading = {
    subtitle: "Why Choose Us",
    title: "Empowering Brands with <br> AI, Creativity & Digital Strategy",
    content:
      "We combine innovation and technology to help brands grow smarter and faster in the digital era.",
  };

  const whyContent = [
    {
      slug: "artificial-intelligence-automation",
      img: "/assets/img/service/icon-1.png",
      title: "Artificial Intelligence & Automation",
      content:
        "Enhance efficiency with intelligent automation and AI-driven workflows designed to save time and scale growth.",
    },
    {
      slug: "digital-marketing",
      img: "/assets/img/service/icon-2.png",
      title: "Digital Marketing",
      content:
        "Boost your online reach with data-based marketing strategies that engage audiences and drive conversions.",
    },
    {
      slug: "web-development",
      img: "/assets/img/service/icon-3.png",
      title: "Web Development",
      content:
        "Build responsive, high-performing websites that reflect your brand and deliver exceptional user experiences.",
    },
    {
      slug: "logo-design",
      img: "/assets/img/service/icon-4.png",
      title: "Logo Design",
      content:
        "Create a memorable identity with professional, creative logo designs that define your brand personality.",
    },
    {
      slug: "seo",
      img: "/assets/img/service/icon-5.png",
      title: "SEO (Search Engine Optimization)",
      content:
        "Increase visibility and rank higher with smart SEO practices that attract the right audience organically.",
    },
    {
      slug: "creative-production-animation",
      img: "/assets/img/service/icon-6.png",
      title: "Creative Production & Animation",
      content:
        "Bring stories to life with stunning 2D, 3D, and motion graphics tailored for brands, ads, and digital content.",
    },
  ];

  return (
    <section className="service-section fix section-padding">
      <div className="left-shape float-bob-y">
        <img src="/assets/img/service/left-shape.png" alt="img" />
      </div>
      <div className="right-shape">
        <img src="/assets/img/service/right-shape.png" alt="img" />
      </div>
      <div className="bg-shape">
        <img src="/assets/img/service/bg-shape.png" alt="img" />
      </div>
      <div className="container">
        <div className="section-title-area">
          <div className="section-title">
            <div className="sub-title wow fadeInUp">
              <span>{heading.subtitle}</span>
            </div>
            <h2 className="wow fadeInUp" data-wow-delay=".3s">
              {parse(heading.title)}
            </h2>
          </div>
          <p className="wow fadeInUp" data-wow-delay=".5s">
            {parse(heading.content)}
          </p>
        </div>

        <div className="row">
          {whyContent.map((item, i) => (
            <div
              key={i}
              className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp"
              data-wow-delay=".3s"
            >
              <div className="service-box-items">
                <div className="icon">
                  <img src={item.img} alt="img" />
                </div>
                <div className="content">
                  <h4>
                    <Link to={`/service/${item.slug}`}>{item.title}</Link>
                  </h4>
                  <p>{item.content}</p>
                  <Link to={`/service/${item.slug}`} className="link-btn">
                    Read More <i className="bi bi-arrow-right"></i>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatWeDo;
