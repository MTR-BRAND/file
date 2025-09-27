import React from 'react'
import { NavLink } from 'react-router'

function Card({img , title , details , id}) {


  // function handelToId(){
  //   // console.log(id)
  // }


  return (
    <div className='mt-[60px]'>
        <div className='w-[300px] h-[300px] rounded-3xl shadow-black shadow-2xl/15 border-[1px] border-[#0000001c] flex flex-col gap-2 p-[15px]'>
        <div className='w-[80px] h-[80px] self-center rounded-full'>
            <img className=' object-cover' src={img} alt="" />
        </div>
            <hr />
            <h1 className='text-2xl mt-3'>{title}</h1>
            <p className='text-xl'>{details}</p>
            <NavLink to={id}><button className='w-full btn bg-black text-xl mt-2 text-white border-none outline-none'>Doc's</button></NavLink>
        </div>
    </div>
  )
}

export default Card