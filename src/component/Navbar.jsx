import React, { useState } from 'react'
import { Link } from "react-router-dom"
import Logo from "../assets/logo2.png"
import { ShoppingCart } from "lucide-react";
import { User } from "lucide-react";
import {Menu } from "lucide-react";
import {X } from "lucide-react";
import ResponsiveMenu from './ResponsiveMenu';

 export const  NavBarMenu = [
    {
        id: 1,
        title: "Home",
        link: "/",
    },
    {
        id: 2,
        title: "Mens",
        link: "/mens",
    },
    {
        id: 3,
        title: "Women",
        link: "/women",
    },
    {
        id: 4,
        title: "Kids",
        link: "/kids",
    },
    {
        id: 5,
        title: "Contact",
        link: "/contact",
    },
]


const Navbar = () => {

    const [showMenu,setShowMenu]=useState(false)

    const toggleMenu=()=>{
        setShowMenu(!showMenu)
    }
    return (
        <div className='text-black py-8'>

            <div className="containers flex mx-auto flex w-full justify-between items-center" >

                {/* logo section  */}
                <div>
                    <img src={Logo} alt="" className='max-w-[100px]' />
                </div>

                {/* menu section  */}

                <div className="hidden md:block ">
                    <ul className='flex items-center gap-4 relative z-40'>

                        {
                            NavBarMenu.map((item, index) => (
                                <li key={index}>
                                    <Link to={item.link} className="inline-block text-base font-bold py-2 px-3 uppercase">
                                        {item.title}</Link>
                                </li>
                            ))
                        }
                        <li>
                            <Link to="/cart">
                                <button className='text-xl '>

                                    <ShoppingCart />
                                </button>
                            </Link>
                            <button className='text-xl ps-14'>
                                < User />

                            </button>

                        </li>

                    </ul>
                </div>

                <div className='flex gap-8 md:hidden z-50'>
                    <Link to="/cart">

                        <ShoppingCart />

                    </Link>


                    {/* mobile hamburger . */}

                    {
                        showMenu ? (
<X size={30}  onClick={toggleMenu} className='cursor-pointer transition-all md:hidden z-50 ' />
                        ):(
<Menu  onClick={toggleMenu} className='cursor-pointer transition-all md:hidden z-50 ' size={30}/>
                        )
                    }

                </div>
            </div>
                <div>
                    <ResponsiveMenu  showMenu={showMenu} setShowMenu={setShowMenu}/>
                </div>

        </div>
    )
}

export default Navbar

