import React from 'react'
import Header from '../../component/Header'
import Slidebar from '../../component/Slidebar'
import ProfileCard from '../../component/Profie/ProfileCard'
import FriendCards from '../../component/Cards/FriendCards'
import './style.css'

const Home = () => {
  return (
    <div className='home-page'>
      <div className="home-sidebar">
        <Slidebar/>
      </div>
      
        <div className='home-content'>
        <Header />
        <div className='inner-cards'>
          <div className="profile-card-box">
          <ProfileCard />
          </div>
          <div className="map">
          {
          
            Array(3).fill().map((item)=>(

              <FriendCards />
  ))
          }
          
          </div>
       
        </div>
        </div>
    </div>
  )
}

export default Home