import { useEffect, useRef } from "react";
import Slider from "react-slick";
import loadBackgroudImages from "../Common/loadBackgroudImages";

const Testimonial2 = () => {

    const settings = {
            dots: false,
            infinite: true,
            speed: 2000,
            slidesToShow: 1,
            slidesToScroll: 1,
            arrows: false,
            swipeToSlide: true,
            autoplay: true,
            autoplaySpeed: 4000,        
            responsive: [
              {
                breakpoint: 1399,
                settings: {
                  slidesToShow: 1,
                }
              },
              {
                breakpoint: 1199,
                settings: {
                  slidesToShow: 1,
                }
              },{
                breakpoint: 575,
                settings: {
                  slidesToShow: 1,
                }
              }
            ]
          };  
    
          const sliderRef = useRef(null);
    
          const next = () => {
            sliderRef.current.slickNext();
          };
        
          const previous = () => {
            sliderRef.current.slickPrev();
          }; 

        useEffect(() => {
            loadBackgroudImages();
        }, []);

     const testimonialContent = [
  {
    img: 'https://res.cloudinary.com/dm7vadqc9/image/upload/v1762430074/02_jwbfiy.png',
    subtitle: 'Marketing Manager',
    title: 'Esther Howard',
    content: 'Working with this team was seamless. They delivered results fast and made our brand stand out online.',
  },
  {
    img: 'https://res.cloudinary.com/dm7vadqc9/image/upload/v1762511679/image-102x102_a3nzsl.png',
    subtitle: 'Product Designer',
    title: 'Liza Elwards',
    content: 'Professional, responsive, and creative — they turned our ideas into something truly impactful and effective.',
  },
  {
    img: 'https://res.cloudinary.com/dm7vadqc9/image/upload/v1762435164/image-102x102_rzfa4i.png',
    subtitle: 'Software Engineer',
    title: 'Ralph Edwards',
    content: 'The experience was fantastic. Their tech expertise and design skills exceeded every expectation we had.',
  },
  {
    img: 'https://res.cloudinary.com/dm7vadqc9/image/upload/v1762435630/image-102x102_1_woncie.png',
    subtitle: 'Sophie James',
    title: 'Theresa Webb',
    content: 'They brought creativity and precision to every step — a perfect partner for digital growth and branding.',
  },
];

    return (
        <section className="testimonial-section fix section-padding pt-0 bg-cover" data-background="/assets/img/testimonial/testimonial-bg.jpg">
            <div className="container">
                <div className="testimonial-wrapper-2">
                    <div className="row g-4 align-items-center">
                        <div className="col-lg-6">
                            <div className="testimonial-image">
                                <img src="https://res.cloudinary.com/dm7vadqc9/image/upload/v1762514853/03_e1xak1.png" alt="img" className="wow img-custom-anim-left" data-wow-duration="1.5s" data-wow-delay="0.3s" />
                                <div className="rocket-shape">
                                    <img src="/assets/img/testimonial/rocket.png" alt="img" />
                                </div>
                                <div className="msg-shape float-bob-y">
                                    <img src="/assets/img/testimonial/msg.png" alt="img" />
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="testimonial-content">
                                <div className="section-title">
                                    <div className="sub-title bg-color-2 wow fadeInUp">
                                        <span>TESTIMONIALS</span>
                                    </div>
                                    <h2 className="wow fadeInUp" data-wow-delay=".3s">
                                        Your Marketing Solutions
                                        Happy Clients Says?
                                    </h2>
                                </div>
                                <div className="swiper testimonial-slider-3">
                                    <div className="swiper-wrapper">
                                    <Slider ref={sliderRef} {...settings}>
                                    {testimonialContent.map((item, i) => (
                                        <div key={i} className="swiper-slide">
                                            <div className="testimonial-card-items">
                                                <div className="client-info">
                                                    <div className="client-img">
                                                        <img src={item.img} alt="img" />
                                                    </div>
                                                    <div className="client-content">
                                                        <h5>{item.title}</h5>
                                                        <span>{item.subtitle}</span>
                                                    </div>
                                                </div>
                                                <p>
                                                {item.content}
                                                </p>
                                                <div className="icon">
                                                    <img src="/assets/img/testimonial/icon.png" alt="img" />
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                    </Slider>

                                    </div>
                                </div>
                                <div className="array-button">
                                    <button onClick={previous} className="array-prev"><i className="bi bi-arrow-up"></i></button>
                                    <button onClick={next} className="array-next"><i className="bi bi-arrow-down"></i></button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonial2;