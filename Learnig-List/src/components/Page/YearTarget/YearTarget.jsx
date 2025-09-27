import React, { useEffect, useState } from 'react'
import Card from '../../Card/Card'
import { DotLottieReact } from '@lottiefiles/dotlottie-react'

function YearTarget() {

  const [LearnData , setLearnData] = useState([])

    useEffect(()=>{
      const fetchData = async () => {
      const res = await  fetch('http://localhost:3000/cardlist')
      const data  = await res.json()
      setLearnData(data)
  
      }
      fetchData()
    },[])
  


  return (
    <div className='mt-[60px]'>


      
        {/* <h1 className='text-4xl font-semibold'>This Year Target <span className='text-[#969696]'>:</span></h1> */}



      <div className='flex flex-col items-center justify-center gap-2'>
        <DotLottieReact
          src="/public/Lottie/lottieA.json"
          loop
          autoplay
        className='w-[250px]' />

        <h1 className='text-4xl font-semibold text-center'>This Year Target </h1>
      </div>

        <div className='flex flex-wrap justify-center gap-4 '>
          {
            LearnData.map((item , index) =>(
              item.section === "learning" ?
              <Card key={index} img={item.image} title={item.title} details={item.details} id={item._id}/> : ""
            ))
          }

        </div>


    </div>
  )
}

export default YearTarget