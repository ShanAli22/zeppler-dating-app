import React from 'react'
import './style.css'
import Photo from '../../assets/download.png'



function Card() {
  return (
   <div className="massage-card">
    <img className="massage-card-image" src={Photo} alt="" />

    </div>
  )
}

export default Card