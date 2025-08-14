import React, { useState } from 'react'
import logoImg from '../../assets/images/logo.svg'
import Nav from './Nav'
import mobileMenuIcon from '../../assets/images/icon-hamburger.svg'
import MobileOverlay from '../OverlayMenu/OverlayMenu'
import './header.scss'

export default function Header() {

 const [isVisible, setIsVisible] = useState(false); 

  return (
      <header className='nav__container'>
              <img src={mobileMenuIcon} alt="" className='nav__mobile-icon' onClick={()=> setIsVisible(!isVisible)}/>
              <div className="logo"><img src={logoImg} alt="logo image" className='logo__image'/></div>
          <Nav />
          {isVisible && (
              <MobileOverlay visible = {isVisible} onClose={() => setIsVisible(false)} />
          )}
      </header>
  )
}

