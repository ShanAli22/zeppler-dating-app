import React from 'react'
import Photo from '../Profie/download.png'
import './ProfileCard.css'
import Profile from '../Profie/profile.png'


function ProfileCard() {
  return (
<div className="dashboard">
<div className="dashboard-card">
           <div className="back-cover">
            <img src={Photo} alt="" />
           </div>
     <div className="profile">
      <img src={Profile} alt="" />   
        </div>
        <div className="profile-card-tabs">
                    <span className='profile1'>Profile</span>
                     <span className='prefer'>Preference </span>   
               </div>
               <div className="profile-contect-info">
                    <div>
               <div className="class-box">
                    <span className='color'>Bio</span>
                    <p style={{width:'150px'}}>My name is Shan Ali , iam from Rahim yar khan</p>
               </div>
               <div className="class-box">
                    <span className='color'>Date of Birth</span>
                    <p style={{width:'75px'}}>2002-07-12</p>
               </div>
               <div className="class-box">
                    <span className='color'>My location</span>
                    <p style={{width:'100px'}}>Rahim yar khan</p>
               </div>

               <div className="class-box">
                    <span className='color'>Height</span>
                    <p style={{width:'46px'}}>6 feet</p>
               </div>
               <div className="class-box">
                    <span className='color'>Weight</span>
                    <p style={{width:'46px'}}>77 kg</p>
               </div>

               <div className="btn-edit-profile">
                    <button className='btn'>Edit Profile</button>
                    </div>



     </div>
</div>

</div>

</div>


  )
 }

export default ProfileCard