import React from 'react'
import './Header.css'
import Profile from '../assets/testimonials-5.jpg'
import { AlignJustify } from 'lucide-react'
 const header = () => {
  return (
  <div className='header'>
      <div className="name">
       <span>Hello, Rana  </span>
      </div>
        {/* <div className="option-open-bar">
        <AlignJustify size='22px' />
        </div> */}
      <div className="pic">
      <div className="option-open-bar">
        <AlignJustify size='22px' />
        </div>
        <img src={Profile} alt="" />
      </div>
      

       
  </div>
  )
}
export default header