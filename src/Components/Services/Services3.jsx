import { Link } from "react-router-dom";

const Services3 = () => {

    // const chooseContent = [
    //     {img:'/assets/img/service/icon-1.png', title:'Digital Marketing', content:'Lorem dolor amet consectetur read adipiscing any more elit.'},
    //     {img:'/assets/img/service/icon-2.png', title:'SEO Analytics', content:'Lorem dolor amet consectetur read adipiscing any more elit.'},
    //     {img:'/assets/img/service/icon-3.png', title:'Social Marketing', content:'Lorem dolor amet consectetur read adipiscing any more elit.'},
    //     {img:'/assets/img/service/icon-4.png', title:'Email Marketing', content:'Lorem dolor amet consectetur read adipiscing any more elit.'},
    //     {img:'/assets/img/service/icon-5.png', title:'Social Media Marketing', content:'Lorem dolor amet consectetur read adipiscing any more elit.'},
    //     {img:'/assets/img/service/icon-6.png', title:'Better audiences', content:'Lorem dolor amet consectetur read adipiscing any more elit.'},
    //   ]; 

      
const chooseContent = [
  {
    img: '/assets/img/service/icon-1.png',
    title: 'Artificial Intelligence & Automation',
    content:
      'Enhance efficiency with intelligent automation and AI-driven workflows designed to save time and scale growth.',
  },
  {
    img: '/assets/img/service/icon-2.png',
    title: 'Digital Marketing',
    content:
      'Boost your online reach with data-based marketing strategies that engage audiences and drive conversions.',
  },
  {
    img: '/assets/img/service/icon-3.png',
    title: 'Web Development',
    content:
      'Build responsive, high-performing websites that reflect your brand and deliver exceptional user experiences.',
  },
  {
    img: '/assets/img/service/icon-4.png',
    title: 'Logo Design',
    content:
      'Create a memorable identity with professional, creative logo designs that define your brand personality.',
  },
  {
    img: '/assets/img/service/icon-5.png',
    title: 'SEO (Search Engine Optimization)',
    content:
      'Increase visibility and rank higher with smart SEO practices that attract the right audience organically.',
  },
  {
    img: '/assets/img/service/icon-6.png',
    title: 'Creative Production & Animation',
    content:
      'Bring stories to life with stunning 2D, 3D, and motion graphics tailored for brands, ads, and digital content.',
  },
];

    return (
        <section className="service-section fix section-padding">
            <div className="container">
                <div className="row g-4">

                {chooseContent.map((item, i) => (
                    <div key={i} className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".3s">
                        <div className="service-box-items mt-0">
                            <div className="icon">
                                <img src={item.img} alt="img" />
                            </div>
                            <div className="content"> 
                                <Link to={`/service/${item.title.toLowerCase().replace(/[\s&()]+/g, "-")}`}>
  {item.title}
</Link>
                                <p>{item.content}</p>
                                <Link to={`/service/${item.title.toLowerCase().replace(/[\s&()]+/g, "-")}`} 
  className="link-btn">Read More <i className="bi bi-arrow-right"></i></Link>             


                            </div>
                        </div>
                    </div>
                    ))}

                </div>
            </div>
        </section>
    );
};

export default Services3;