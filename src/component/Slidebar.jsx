import { SquareMenu } from 'lucide-react'
import {Divide,Heart}from 'lucide-react'
import {Mail}from 'lucide-react'
import {UserRound }from 'lucide-react'
import {CircleHelp }from 'lucide-react'
import {Power}from 'lucide-react'
import {ArrowRight }from 'lucide-react'
import {Link} from 'react-router-dom';

import React from 'react'
import './Slidebar.css'

function Slidebar() {
  return (
    <div className='sidebar'>
      <div className="logo">
        <img src="https://zeppler-online-dating.netlify.app/static/media/logo.188c6add5122397f26d7.png" alt="" />
      </div>
       <div className="main-slidebar-container">
           <div className="slidebar-main">
                <div className="sidebar-items">
                <SquareMenu size={22} color='white' />
              <Link to="/" className='style'><span>Dashboard</span></Link>
            </div>
            </div>
             <div className="slidebar-main">
             <div className="sidebar-items">
                <Heart size={22} color='white' />
                <Link to="/Matches"  className='style'><span>Matches</span> </Link>
            </div>
            </div>
            <div className="slidebar-main">
            <div className="sidebar-items">
                <Mail size={22} color='white' />
                  <Link to="/Massages"  className='style'><span>Massages</span> </Link> 
            </div>
            </div>
            <div className="slidebar-main">
            <div className="sidebar-items">
                <UserRound  size={22} color='white' />
           <Link to="/MyProfile"  className='style'><span>My Profile</span> </Link> 
            </div>
            </div>
            <div className="slidebar-main">
            <div className="sidebar-items">
                <CircleHelp  size={22} color='white'/>
             <Link to="/faq"  className='style'><span>Faq</span> </Link> 
            </div>
            </div>

       <div className="slidebar-btn">
           <div className="left-sign">
           <Power t size='30' color='white' width='25px' />
           </div>
           <span className='logout'>  Logout</span>
          <div className="right-sign">
           <ArrowRight  size='30' width='32px' />

</div>
</div>
            </div>
            
            
            
   
          
              </div> 
  
  )
}
export default Slidebar
