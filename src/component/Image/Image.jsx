import React from 'react'
import './style.css'
import Photo from '../../assets/download.png'

function Image() {
  return (
    <div className="main-image">
        <div className="image-img">
            <img src={Photo} alt="" />
        </div>
        <div className="name">
           <span>Moeed Farooq</span>
           <p>hi shan</p>
        </div>
     

    </div>
  )
}

export default Image