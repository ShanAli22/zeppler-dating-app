import React from 'react'
import Slidebar from '../Slidebar'
import Header from '../Header'
import FriendCards from '../Cards/FriendCards'
import './index.css'
import client from  '../../assets/client.jpg'

function Match() {
  return (
    <>
<div className="matches-main">
        <div className="matches-slidebar">
        <Slidebar/>
        </div>

    <div className="container-matches">
    <Header />

    <div className="matches-content">

    <div className="header-matches">
      <h3>Mutually Matches Profiles</h3>

      <div className="match-map">
      {
          
          Array(3).fill().map((item)=>(

            <FriendCards />
))
        }
      </div>
    </div>
    
</div>
</div>

</div>
  </>

  )
}

export default Match