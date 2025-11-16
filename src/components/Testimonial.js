import React from 'react';
import ProfilePic from '../Assets/john-doe-image.png';
import { AiFillStar } from 'react-icons/ai';

const Testimonial = () => {
    return (
        <div className='work-section-wrapper'>
            <div className='work-section-top'>
                <p className='primary-subheading'>Testimonial</p>
                <h1 className='primary-heading'>What They Are Saying</h1>
                <p className='primary-text'>Hear directly from the people who trust us — real stories, real results, and real satisfaction.</p>
            </div>
            <div className='testimonial-section-bottom'>
                <img src={ProfilePic} alt='' />
                <p>"Working with this platform was smooth and efficient. The attention to detail and professionalism truly impressed me."</p>
                <div className='testimonials-stars-container'>
                    <AiFillStar />
                    <AiFillStar />
                    <AiFillStar />
                    <AiFillStar />
                    <AiFillStar />
                    <h2>React Rudra</h2>
                </div>
            </div>
        </div>
    )
}

export default Testimonial;