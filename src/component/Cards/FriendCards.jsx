import React from 'react'
import './FriendsCards.css'
import Photo from '../Profie/download.png'
import { MapPin } from 'lucide-react'

function FriendCards() {
  return (
    <>

     
    <div className="frnds-card">

    <img className='imagess' src={Photo} alt="" />
    
    <div className="name-location">  
    <span>Shan Ali</span>

      
    </div>
  </div>
   
      
  </>
  
  )
}

export default FriendCards