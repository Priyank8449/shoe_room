import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import React from 'react'
import Navbar from './component/Navbar'

import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import Women from './Pages/Women'
import Contact from './Pages/Contact'
import Home from './Pages/Home'
import Kids from './Pages/Kids'
import Mens from './Pages/Mens'
import Cart from './Pages/Cart'



const router=createBrowserRouter([

  {
    path:"/",
    element:<Home/>,
  },
  {
    path:"/mens",
    element:<Mens/>,
  },
  {
    path:"/women",
    element:<Women/>,
  },
  {
    path:"/kids",
    element:<Kids/>,
  },
  {
    path:"/contact",
    element:<Contact/>,
  },
  {
    path:"/cart",
    element:<Cart/>,
  },
])
const App = () => {
  return (
    <>
      <main className='overflow-x-hidden'>
      <RouterProvider router={router} />
      </main>
          
    </>
   
  )
}

export default App