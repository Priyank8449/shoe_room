import React from 'react'
import { User } from "lucide-react";
import { NavbarMenu } from './Navbar';
import { Link } from 'react-router-dom';


const ResponsiveMenu = ({showMenu,setShowMenu}) => {
  return (
    <div className={`${showMenu?  "translate-x-0" : "-translate-x-90"} fixed bottom-0
     top-0 z-20 flex  h-screen w-[75%] flex-col justify-between bg-white/50 backdrop-blur-sm px-8 pb-6 pt-16 text-black transition-all duration-200 md:hidden rounded-r-xl shadow-md`}>


<div>
    <div className='flex items-center justify-start gap-3'  >
        <User  size={30} />
        <div>
            <h1>Hello User</h1>
            <h1 className='text-sm text-slate-500'>Premium User</h1>
        </div>
    </div>
    <nav className='mt-12'>
        <ul className='space-y-4 text-sm text-black flex flex-col '>
            {NavbarMenu.map((item,index)=>(
                <li key={index} onClick={()=>setShowMenu(flase)}>
                    <Link to={item.link} className='inline-block text-base font-semibold py-2 px-3 uppercase'>
                    
                    {item.title}
                    </Link>
                </li>
            ))}
        </ul>
    </nav>
</div>

<div>
    <h1>Made with ❤️ by Priyank</h1>
</div>
    </div>
  )
}

export default ResponsiveMenu