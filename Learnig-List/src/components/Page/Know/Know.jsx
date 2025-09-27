import React, { useEffect, useState } from 'react'
import Card from '../../Card/Card'
import { DotLottieReact } from '@lottiefiles/dotlottie-react';


function Know() {

  const [knowData , setKnowData] = useState([])


  useEffect(()=>{
    const fetchData = async () => {
    const res = await  fetch('http://localhost:3000/cardlist')
    const data  = await res.json()
    setKnowData(data)

    }
    fetchData()
  },[])



  return (
    <div className='mt-[100px] mb-[60px]'>


      <div className='flex flex-col items-center justify-center gap-2'>
        <DotLottieReact
          src="/public/Lottie/lottieB.json"
          loop
          autoplay
        className='w-[250px]' />
        
        <h1 className='text-4xl font-semibold text-center'>Everything I know</h1>

      </div>

        <div className='flex flex-wrap justify-center gap-4 '>

          {
            knowData.map((item ,index)=>(
              item.section === 'know' ?
                 <Card key={index} img={item.image} title={item.title} details={item.details} id={item._id}/> : ""
            ))
          }

          
        </div>


    </div>
  )
}

export default Know