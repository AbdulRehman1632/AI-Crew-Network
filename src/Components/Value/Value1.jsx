
const Value1 = () => {

    const chooseContent = [
  { 
    iconclass: 'bi bi-people', 
    title: 'Integrity', 
    content: 'We build lasting trust through transparency, accountability, and genuine partnerships that drive real impact.'
  },
  { 
    iconclass: 'bi bi-pie-chart', 
    title: 'Simplicity', 
    content: 'Our AI-driven solutions simplify complex challenges, making digital transformation effortless and efficient.'
  },
  { 
    iconclass: 'bi bi-cloudy', 
    title: 'Performance', 
    content: 'We deliver high-performing systems that enhance speed, accuracy, and business productivity across all platforms.'
  },
  { 
    iconclass: 'bi bi-check-circle', 
    title: 'Innovation', 
    content: 'By combining creativity and technology, we continuously evolve to create smarter, future-ready solutions.'
  },
];


    return (
        <section className="value-section fix section-padding section-bg pt-0">
        <div className="value-shape">
            <img src="/assets/img/value-shape.png" alt="img" />
        </div>
        <div className="value-shape-2">
            <img src="/assets/img/value-shape-2.png" alt="img" />
        </div>
        <div className="container">
            <div className="section-title text-center wow fadeInUp" data-wow-delay=".3s">
                <h2>Our values</h2>
            </div>
            <div className="row">
            {chooseContent.map((item, i) => (
                <div key={i} className="col-xl-3 col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".2s">
                    <div className="value-box-items">
                        <div className="icon">
                           <i className={item.iconclass}></i>
                        </div>
                        <div className="content">
                            <h3>{item.title}</h3>
                            <p>
                            {item.content}
                            </p>
                        </div>
                    </div>
                </div>
))}


            </div>
        </div>
    </section>
    );
};

export default Value1;