import React from 'react'
import AboutBackground from '../Assets/about-background.png';
import AboutBackgroundImage from '../Assets/about-background-image.png'
import { BsFillPlayCircleFill } from 'react-icons/bs';

const About = () => {
    return (
        <div className='about-section-container'>
            <div className='about-background-image-container'>
                <img src={AboutBackground} alt='' />
            </div>
            <div className='about-section-image-container'>
                <img src={AboutBackgroundImage} alt='' />
            </div>
            <div className='about-section-text-container'>
                <p className='primary-subheading'>About</p>
                <h1 className='primary-heading'>Food is the Foundation of Good Health</h1>
                <p className='primary-text'>We aim to connect you with your favorite restaurants and deliver fresh, hot meals as fast as possible. Good food shouldn’t make you wait.</p>
                <p className='primary-text'>Our meals are prepared using clean, natural ingredients designed to support a healthy lifestyle without compromising on taste.</p>
                <div className='about-buttons-container'>
                    <button className='secondary-button'>Learn More</button>
                    <button className='watch-video-button'> {""}<BsFillPlayCircleFill /> Watch Video</button>
                </div>
            </div>
        </div>
    )
}

export default About;