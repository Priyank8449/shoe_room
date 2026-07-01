import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import React from 'react'
import Navbar from './component/Navbar'
import Navbar2 from './component/Navbar2'
import Footer from './component/Footer'
import ProductList from './component/ProductList'
import SingleProduct from './component/SingleProduct'

import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import Women from './Pages/Women'
import Contact from './Pages/Contact'
import Home from './Pages/Home'
import Kids from './Pages/Kids'
import Mens from './Pages/Mens'
import Cart from './Pages/Cart'



const router = createBrowserRouter([
  {
    path:'/',
    element: <><Home/><Footer/></>
  },
  {
    path:'/mens',
    element: <><Navbar2/><ProductList category="men"/><Footer/></>
  },
  {
    path:'/women',
    element: <><Navbar2/><ProductList category="women"/><Footer/></>
  },
  {
    path:'/kids',
    element: <><Navbar2/><ProductList category="kid"/><Footer/></>
  },
  {
    path:'/contact',
    element: <><Navbar2/><Contact/><Footer/></>
  },
  {
    path: "/products/:productId",
    element: <><Navbar2/><SingleProduct/><Footer/></>
  },
  {
    path:'/cart',
    element: <><Navbar2/><Cart/><Footer/></>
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