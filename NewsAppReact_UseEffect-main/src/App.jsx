import React from 'react'

import { BrowserRouter,Routes,Route } from 'react-router-dom'
import NavBar from './Components/NavBar'
import Home from './Pages/Home'
import News from './Pages/News'

export default function App() {
  return (
    <div>
      <BrowserRouter>
      <NavBar/>
        <Routes>
          <Route path = "/" element = {<Home/>}  />
          <Route path = "/news" element = {<News/>}  />
        </Routes>
      </BrowserRouter>
    </div>
  )
}
