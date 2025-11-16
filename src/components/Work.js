import React from 'react'
import PickMeals from '../Assets/pick-meals-image.png';
import ChooseMeals from '../Assets/choose-image.png';
import DeliveryMeals from '../Assets/delivery-image.png';


const Work = () => {

    const workInfoData = [
        {
            image: PickMeals,
            title: "Pick Meals",
            text: "Browse our menu and pick your favorite meals made with fresh ingredients and delicious flavors.",
        },
        {
            image: ChooseMeals,
            title: "Choose How Often",
            text: "Select your meal schedule—order once or create a weekly plan that fits your lifestyle.",
        },
        {
            image: DeliveryMeals,
            title: "Fast Deliveries",
            text: "Enjoy quick and reliable delivery right to your doorstep, always fresh and on time.",
        },
    ];

    return (
        <div className='work-section-wrapper'>
            <div className='work-section-top'>
                <p className='primary-subheading'>Work</p>
                <h1 className='primary-heading'>How It Works</h1>
                <p className='primary-text'>“We make ordering food simple. Just pick your meal, choose your schedule, and enjoy fast delivery at your doorstep.”</p>
            </div>
            <div className='work-section-bottom'>
                {workInfoData.map((data) => (
                    <div className='work-section-info'>
                        <div className='info-boxes-img-container'>
                            <img src={data.image} alt='' />
                        </div>
                        <h2>{data.title}</h2>
                        <p>{data.text}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Work;