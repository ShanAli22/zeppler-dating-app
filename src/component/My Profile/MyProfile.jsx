import React from 'react'
import './style.css'
import Slidebar from '../Slidebar'
import Header from '../Header'
import Photo from '..//../assets/download.png'
import Profile from '..//../assets/profile.png'
import { Cake, Gem, Import } from 'lucide-react'
import { Shield } from 'lucide-react'
import { Ruler } from 'lucide-react'
import { Dumbbell } from 'lucide-react'
import { MapPin } from 'lucide-react'
import { BookUser } from 'lucide-react'


function MyProfile() {
  return (
    <div className="myprofile-main">
        <div className="myprofile-slidebar">
          <Slidebar/>
        </div>
        <div className="myprofile-header">
            <Header/>
            <div className="myprofile-main-container">
                <div className="main-profile-info">

                   <div className="profilecard-container">
                     <div className="myprofile-cover-pic">
                        <img src={Photo} alt="" />
                                <div className="myprofile-profile-pic">
                                    <img src={Profile} alt="" />
                                </div>
                             <div className="name">
                                <span>Rana Shan</span>
                                <p>Multan</p>
                                </div>
                              <div className="myprofile-button">
                                <button>Edit Profile</button>
                              </div>
                         </div>

                        </div>
             <div className="info-conatainer">
                            <div className="info-heading">
                                <h3>Rana Shan</h3>
                            </div>
                            <div className="info-about">
                                <div className="info-about-me">
                           <Cake size="20px" />
                           <div className="info-me">
                                <span>Date of Birth</span>
                                <p>2002-12-07</p>
                                </div>
                        </div>
                        <div className="info-about-me">
                           <Shield size="20px" />
                           <div className="info-me">
                                <span>Gender</span>
                                <p>Male</p>
                                </div>
                        </div>
                        <div className="info-about-me">
                             <Gem size="20px" /> 
                           <div className="info-me">
                                <span>Martial Status</span>
                                <p>Single</p>
                                </div>
                        </div>
                        </div>
         <div className="info-about2">
                        <div className="info-about-me">
                        <Ruler  size="20"/>
                           <div className="info-me">
                                <span>Height</span>
                                <p>6 feet</p>
                                </div>
                        </div>
                        <div className="info-about-me">
                           <Dumbbell  size="20px" />
                           <div className="info-me">
                                <span>Weight</span>
                                <p>77kg</p>
                                </div>
                        </div>
                        <div className="info-about-me">
                           <MapPin size="20px" />
                           <div className="info-me">
                                <span>Location</span>
                                <p>Rahim Yar khan</p>
                                </div>
                        </div>
         </div>
         <div className="info-about2">
                        <div className="info-about-me">
                        <BookUser size="20"/>
                           <div className="info-me">
                                <span>Bio</span>
                                <p>My name is Shan Ali and i am from Rahim yar khan</p>
                                </div>
                        </div>
</div>
                 </div>     
                </div>
                </div>
            </div>
        </div>
  )
}

export default MyProfile