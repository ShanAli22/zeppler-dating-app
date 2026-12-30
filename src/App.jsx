import { useState } from 'react'
import Slidebar from './component/Slidebar'
import Header from './component/Header'
import ProfileCard from './component/Profie/ProfileCard'
import FriendCards from './component/Cards/FriendCards'

 import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './Pages/Home.jsx/Home'
 import Router from './component/Routing/Router'
function App() {
  const [count, setCount] = useState(0)

  return (
    <Router />

  )
}

export default App
