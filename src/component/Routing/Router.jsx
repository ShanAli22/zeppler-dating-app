import React from 'react';
import { BrowserRouter , Routes, Route } from 'react-router-dom';
import Header from '../Header'
import ProfileCard from '../Profie/ProfileCard'; 
import Home from '../../Pages/Home.jsx/Home';
import Matches from '../Matches/Match';
import Massage from '../Massages/Massage';
import MyProfile from '../My Profile/MyProfile';
import Faq from '../Faq/Faq';



function App() {
  return (
    <BrowserRouter>
    <Routes>
        <Route  path="/" element={<Home />} />
        <Route path="/Matches" element={<Matches/>}/>
         <Route path="/Massages" element={<Massage/>} />   
        <Route path="/MyProfile" element={<MyProfile />} />
        <Route path="/faq" element={<Faq />} />
        
    </Routes>
    </BrowserRouter>
  )
}

export default App