import React from 'react'
import logoImg from '../../assets/images/logo.svg'
import './nav.scss'
export default function Nav() {
  return (
      <header className='nav__container'>
        <div className="logo"><img src={logoImg} alt="logo image" className='logo__image'/></div>      
        <nav className="nav">
            <ul className="nav__list">
                <li className='nav__item'><a href="" className='nav__link'>home</a></li>
                <li className='nav__item'><a href="" className='nav__link'>shop</a></li>
                <li className='nav__item'><a href="" className='nav__link'>about</a></li>
                <li className='nav__item'><a href="" className='nav__link'>contact</a></li>
            </ul>
        </nav>
    </header>
  )
}
