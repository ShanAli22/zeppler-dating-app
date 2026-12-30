import React from 'react'
import  './style.css'
import Slidebar from '../Slidebar'
import Header from '../Header'
import { Dot ,Plus} from 'lucide-react'

function Faq() {
  return (
    <div className="faq-main-container">
        <div className="faq-slidebar">
            <Slidebar/>
        </div>
        <div className="faq-header">
            <Header/>
            <div className="faq-container">
     <div className="left-container">
                <div className="left-massage">
                  <div className="last-massage-header">
                    <span>Browse by Topic</span>
                  </div>
                  <div className="last-massage-question">
                    <div className="question">
                    <Dot size="25px" color='orange'/>
                       <span>General</span>
                    </div>
                    <div className="question">
                    <Dot size="25px" color='red'/>
                       <span>Privacy and Security</span>
                    </div>
                    <div className="question">
                    <Dot size="25px" color='blue'/>
                       <span>Matches and Algorithms</span>
                    </div>
                    <div className="question">
                    <Dot size="25px" color='green'/>
                       <span>Subscription and Payments</span>
                    </div>
                    <div className="question">
                    <Dot size="25px" color='red'/>
                       <span>Reporting and Moderation</span>
                    </div>
                    <div className="question">
                    <Dot size="25px" color='RGB(200 31 242)'/>
                       <span>Technical Support</span>
                      
                    </div>
                    <div className="question">
                    <Dot size="25px" color='yellow'/>
                       <span>Dating Advice and Tips</span>
                      
                    </div>
                  </div>    
                </div>
                <div className="right-container">
                  <div className="faq-right-container-main">
                    <div className="General-heading">
                      <span>General</span>
                    </div>
                    
                    <div className="general-info">
                    <Plus size="20px" />
                        <span>What is your dating point all about?</span>
                    </div>
                    <div className="general-info-text">
                      <p>Our dating platform is dedicated to fostering meaningful connections and facilitating genuine relationships between like-minded individuals. Whether you're seeking companionship, romance, or friendship, our platform provides a safe and inclusive space where singles can meet, chat, and explore potential matches. We prioritize user privacy and security, ensuring that our members can interact with confidence and peace of mind. With our innovative matching algorithm and personalized features, we strive to help users find compatibility and chemistry with others who share their interests, values, and relationship goals. Our goal is to empower individuals to connect authentically and build lasting connections that enrich their lives.</p>
                    </div>

                  </div>
                </div>
                
              </div>
            </div>
        </div>
    </div>
  )
}

export default Faq