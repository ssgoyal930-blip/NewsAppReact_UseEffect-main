import React from 'react'

import { Link } from 'react-router-dom'

export default function NavBar() {
  return (
    <div>
        <h2>News App</h2>
        <ul>
            <li><Link to = {"/"} >Home</Link></li>
            <li><Link to = {"/news"} >News</Link></li>
        </ul>
    </div>
  )
}
