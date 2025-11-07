import { useEffect } from "react";
import loadBackgroudImages from "../Common/loadBackgroudImages";

const SuccessStories = () => {

    useEffect(() => {
        loadBackgroudImages();
    }, []);

    return (
        <section
            className="audience-section fix section-padding bg-cover"
            data-background="/assets/img/audience-bg.jpg"
        >
            <div className="container">
                <div className="audience-wrapper">
                    <div className="row g-4">
                        <div className="col-lg-4">
                            <div className="audience-content">
                                <div className="section-title">
                                    <div className="sub-title bg-color-3 wow fadeInUp">
                                        <span className="wow fadeInUp">Success Stories</span>
                                    </div>
                                    <h2
                                        className="text-white wow fadeInUp"
                                        data-wow-delay=".3s"
                                    >
                                        Driving Real Results Through Innovation
                                    </h2>
                                </div>
                                <p
                                    className="text-white mt-3 wow fadeInUp"
                                    data-wow-delay=".4s"
                                >
                                    From startups to enterprises, AI Crew Network has helped
                                    businesses transform digitally, increase reach, and achieve
                                    measurable growth through smart technology and creative
                                    strategy.
                                </p>
                                <div
                                    className="client-items wow fadeInUp"
                                    data-wow-delay=".5s"
                                >
                                    <div className="client-logo">
                                        <img
                                            src="/assets/img/hero/logo.png"
                                            alt="img"
                                        />
                                    </div>
                                    <div className="client-img">
                                        <img
                                            src="https://res.cloudinary.com/dm7vadqc9/image/upload/v1762430075/client_fuhfj5.png"
                                            alt="img"
                                        />
                                        <div className="star-icon">
                                            <div className="star">
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-regular fa-star"></i>
                                            </div>
                                            <span>450+ reviews</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-8">
                            <div className="audience-right">
                                <div
                                    className="audience-img wow fadeInUp"
                                    data-wow-delay=".3s"
                                >
                                    <img
                                        src="https://res.cloudinary.com/dm7vadqc9/image/upload/v1762430075/audience-img_mrfjcw.jpg"
                                        alt="img"
                                    />
                                </div>
                                <div className="counter-box-area">
                                    <div
                                        className="counter-box wow fadeInUp"
                                        data-wow-delay=".5s"
                                    >
                                        <h2>
                                            <span className="count">500</span>+
                                        </h2>
                                        <div className="content">
                                            <h4>Total Projects</h4>
                                            <p>
                                                Successfully delivered impactful AI and digital
                                                solutions, empowering businesses across various
                                                industries.
                                            </p>
                                        </div>
                                    </div>
                                    <div
                                        className="counter-box wow fadeInUp"
                                        data-wow-delay=".7s"
                                    >
                                        <h2>
                                            <span className="count">300</span>M+
                                        </h2>
                                        <div className="content">
                                            <h4>Client Reach</h4>
                                            <p>
                                                Generated over 300 million impressions and
                                                engagements through data-driven digital campaigns and
                                                creative content strategies.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SuccessStories;
