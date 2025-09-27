import React from 'react'
import { NavLink, Outlet } from 'react-router'
import Navbar from '../Page/Navbar/Navbar'

function MainLayout() {
  return (
    <div className='fira relative'>
        <Navbar/>
        <div>
            <Outlet/>
        </div>

        <NavLink to={'/add'}><div className='hover:rotate-180 hover:transition-transform hover:duration-500 fixed bottom-[4%] right-[2%] w-[50px] h-[50px] bg-black  text-white text-7xl p-[40px] rounded-full flex items-center justify-center'>+</div></NavLink>
        
    </div>
  )
}

export default MainLayout