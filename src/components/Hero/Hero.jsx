import Nav from '../Header/Nav';
import Header from '../Header/Header';
import Slider from '../Slider/Slider';
import './hero.scss';
import Button_left from "../../assets/images/icon-angle-left.svg";
import Button_right from "../../assets/images/icon-angle-right.svg";
import Shop__arrow from "../../assets/images/icon-arrow.svg";
import { useState } from 'react';


function Hero() {

const [count, setCount] = useState(1);

  function next(params) {
  
    if (params >= 3) {
      setCount(1);
    }
    else {
      setCount(params += 1)  
    }
  }
  
  function previous(params) {
    if (params <= 1) {
      setCount(3)
    }
    else {
      setCount(params -= 1)  
    }
}

  return (
    <main>
    <section className="hero">
        <Header />
      <div className='container'>
          <Slider slider = {count} />
        <div className="slider__content">
          <div className='slider__text'>
            <h1>Discover innovative ways to decorate</h1>
              <p>We provide unmatched quality, comfort, and style for property owners across the country.
                 Our experts combine form and function in bringing your vision to life. Create a room in your 
                 own style with our collection and make your property a reflection of you and what you love.
                 </p>
            <h2>Shop Now <img src={Shop__arrow} alt="" /></h2>
            </div>
            <div className='slider__btns'>
              <button className='slider__btn left'onClick={()=>{previous(count)}}><img src={Button_left} alt="previous image"  /></button>
              <button className='slider__btn right' onClick={()=>{next(count)}}><img src={Button_right} alt="next image" /></button>
            </div>
        </div>
        </div>
        <div className='about'>
          <div className='about__img-1 about__img-styling'></div>
          <div className='about__content'>
            <h2 className='about__header'>About our furniture</h2>
              <p className='about__text'>
                  Our multifunctional collection blends design and function to suit your individual taste.
                  Make each room unique, or pick a cohesive theme that best express your interests and what
                  inspires you. Find the furniture pieces you need, from traditional to contemporary styles
                  or anything in between. Product specialists are available to help you create your dream space.
              </p>
            </div>
            <div className='about__img-2 about__img-styling'></div>
        </div>
    </section>
    </main>
  )
}

export default Hero