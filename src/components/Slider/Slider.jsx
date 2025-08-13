import React from 'react';
import './slider.scss'
import Slider_img_1 from '../../assets/images/desktop-image-hero-1.jpg';
import Slider_img_2 from '../../assets/images/desktop-image-hero-2.jpg';
import Slider_img_3 from '../../assets/images/desktop-image-hero-3.jpg';

const Slider = (props) => {

const sliderImages = {
  1: Slider_img_1,
  2: Slider_img_2,
  3: Slider_img_3
};

  return (
    <div className='slider'>
      <img
        src={sliderImages[props.slider]}
        alt="Slider Image" className='slider__image' />
    </div>
  )
}

export default Slider