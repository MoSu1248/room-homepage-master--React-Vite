import React from 'react'
import Close_icon from '../../assets/images/icon-close.svg'
import './overlay.scss'

export default function OverlayMenu({ visible, onClose  }) {
  

  if (!visible) return null; // hide if not open


  return (
        <div className={"mobile" }>
          <div className='mobile__container'>
            <img src={Close_icon} alt="" className='mobile__close-icon' onClick={onClose} />
              <nav className="mobile__nav">
                  <ul className="mobile__nav-list">
                      <li className='mobile__nav-item'><a href="" className='mobile__nav-link'>home</a></li>
                      <li className='mobile__nav-item'><a href="" className='mobile__nav-link'>shop</a></li>
                      <li className='mobile__nav-item'><a href="" className='mobile__nav-link'>about</a></li>
                      <li className='mobile__nav-item'><a href="" className='mobile__nav-link'>contact</a></li>
                  </ul>
              </nav>
          </div>
    </div>
  )
}

