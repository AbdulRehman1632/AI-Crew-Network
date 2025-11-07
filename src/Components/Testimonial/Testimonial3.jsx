import Slider from "react-slick";

const Testimonial3 = () => {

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
        <section className="testimonial-section-3 section-padding pt-0">
            <div className="overlay-shape">
                <img src="/assets/img/testimonial/overlay-shape.png" alt="img" />
            </div>
            <div className="overlay-shape-2">
                <img src="/assets/img/testimonial/overlay-shape-2.png" alt="img" />
            </div>
            <div className="left-shape">
                <img src="/assets/img/testimonial/left-shape.png" alt="img" />
            </div>
            <div className="right-shape">
                <img src="/assets/img/testimonial/right-shape.png" alt="img" />
            </div>
            <div className="container">
                <div className="testimonial-wrapper-3">
                    <div className="client-1">
                        <img src="https://res.cloudinary.com/dm7vadqc9/image/upload/v1762430074/02_jwbfiy.png" alt="img" />
                    </div>
                    <div className="client-2">
                        <img src="https://res.cloudinary.com/dm7vadqc9/image/upload/v1762511679/image-102x102_a3nzsl.png" alt="img" />
                    </div>
                    <div className="client-3">
                        <img src="https://res.cloudinary.com/dm7vadqc9/image/upload/v1762435164/image-102x102_rzfa4i.png" alt="img" />
                    </div>
                    <div className="client-4">
                        <img src="https://res.cloudinary.com/dm7vadqc9/image/upload/v1762430075/10_iylfh7.png" alt="img" />
                    </div>
                    <div className="swiper testimonial-slider-2">
                        <div className="swiper-wrapper">
                            
                        <Slider {...settings}>
                        {testimonialContent.map((item, i) => (                            
                            <div key={i} className="swiper-slide">
                                <div className="testimonial-content">
                                    <div className="icon">
                                        <img src="/assets/img/testimonial/quote.png" alt="img" />
                                    </div>
                                    <p>
                                    {item.content}
                                    </p>
                                    <div className="client-info">
                                        <div className="client-img">
                                            <img src={item.img} alt="img" />
                                        </div>
                                        <div className="content">
                                            <h6>{item.title}</h6>
                                            <span>{item.subtitle}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            ))}
                            </Slider>


                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonial3;