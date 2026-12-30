import React from 'react'
import Slidebar from '../Slidebar'
import Header from '../Header'
import './style.css'
import Card from '../MassageCard/Card'
import Image from '../Image/Image'
import { Link } from 'lucide-react'

function Massage() {
  return (
    <div className="massage-main">

        <div className="massage-Slidebar">
            <Slidebar/>
            </div>  
            <div className="massage-header">
              <Header />
              <div className="massages-content">
                <div className="heading-massage">
                  <h3>Online Matches</h3>
                  <div className="massage-map">
                                          {
                                  
                                  Array(1).fill().map((item)=>(

                                    <Card />
                        ))
                                }
                                <span>Moeed Farooq</span>

                  </div>
                </div>
        <div className="main-massage-container">
         <div className="massage-list">
                 <div className="massage-list-header">
                     <div className="massage">
                            <span>Massages</span>
                     </div>
                      <div className="all-list-tab">
                               <span>All</span>
                                  <span>Read</span>
                                 <span>Unread</span>
                         </div>
                      
                    </div> 
                    <div className="image-map">
                          {
                            Array(2).fill().map((item)=>(
                              <Image/>
                            ))
                          }
                         </div>
                   </div>
                   <div className="chat-massagge">
                          <div className="chat-header">
                            <div className="class-chat-name">
                              <span>Moeed Farooq</span>
                              <p>Online</p>
                            </div>
                            <div className="chat-with-me">
                              <span>hi shan</span>
                      
                          </div>
                          <div className="chat-with-me">
                              <span>what are you doing?</span>
                      
                          </div>
                          <div className="chat-with-me">
                              <span>hello</span>
                      
                          </div>
                          <div className="chat-with-me">
                              <span>hello</span>
                      
                          </div>
                          <hr />
                          <div className="last-massage">
                            <div className="write-chat">
                             <input type="text" placeholder='Type massage here' />
                            </div>
                            <div className="save-chat">
                               <Link  height="12px"/>
                            </div>
                            <div className="button-send">
                              <button className='send-chat'>Send</button>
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

export default Massage