import React from "react";
import Navbar from "./Navbar";
import BannerBackground from '../Assets/home-banner-background.png';
import BannerImage from '../Assets/home-banner-image.png';
import { FiArrowRight } from 'react-icons/fi';

const Home = () => {
    return (
        <div className="home-container">
            {/* Hello Home Container */}
            <Navbar />
            <div className="home-banner-container">
                <div className="home-bannerImage-container">
                    <img src={BannerBackground} alt="" />
                </div>
                <div className="home-text-section">
                    <h1 className="primary-heading">Your Delicious Food, Delivered Fresh to You</h1>
                    <p className="primary-text">Experience mouth-watering dishes made with fresh ingredients, cooked by our expert chefs, and delivered hot right to your door.</p>
                    <button className="secondary-button">Order Now <FiArrowRight /></button>
                </div>
                <div className="home-image-container">
                    <img src={BannerImage} alt="" />
                </div>
            </div>
        </div>
    )
};

export default Home;