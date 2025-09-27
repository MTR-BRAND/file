import React from 'react'
import { NavLink } from 'react-router'

function Navbar() {
  return (
    <div>
        <nav className='flex justify-center items-center gap-[100px]  fira text-4xl px-[20px] py-[30px] text-[#969696]'>
            <NavLink className={({isActive}) => isActive ? 'border-b-2 leading-tight  hover:text-[black] text-black hover:transition-colors' : 'hover:text-[black] hover:transition-colors'} to={'/'}>Home</NavLink>
            <NavLink className={({isActive}) => isActive ? 'border-b-2 leading-tight hover:text-[black] text-black hover:transition-colors' : 'hover:text-[black] hover:transition-colors'} to={'/clearnig'}>Current Learning</NavLink>
            <NavLink className={({isActive}) => isActive ? 'border-b-2 leading-tight hover:text-[black] text-black hover:transition-colors' : 'hover:text-[black] hover:transition-colors'} to={'/docs'}>Doc's</NavLink>
        </nav>
    </div>
  )
}

export default Navbar