import React, { useEffect, useState } from 'react'
import { NavLink, useLoaderData, useParams } from 'react-router'
import { useForm } from 'react-hook-form'
import axios from 'axios'

function SelfDocs() {
    const [info , setInfo] = useState([])
    const {id} = useParams()
    const [hidden , setHidden] = useState(true)
    const TopicList = useLoaderData()




    // console.log(TopicList)
    // console.log(prams)


    const {register , handleSubmit ,reset ,formState:{errors}} = useForm()
    const Submit = (data)=>{
        axios.post('http://localhost:3000/topic',{
            data,
            id
        })
        reset()

    }




    useEffect(()=>{
        async function data(){
            const res = await fetch('http://localhost:3000/cardlist')
            const docsTopics = await res.json()
            const filters = docsTopics.filter(data => data._id === id)
             setInfo(filters)
  
        }
        data()

    },[id])





    // const [title]
    // console.log(info.map(data => data._id))
    
    const handelToHidden = ()=>{
        setHidden(prev => !prev)
    }

    


  return (
    <div>
        <hr />
        {
            info.map((docs , index )=>(
                <div key={index} className='grid grid-cols-12'>

                <div className='col-span-3 w-full h-screen px-[20px]'>
                    <h1 className='text-center text-2xl font-semibold mt-[30px]'>Topic : {docs.title}</h1>
                    <button onClick={handelToHidden} className='btn w-full mt-5 bg-black border-none text-white text-xl'>Add Topic</button>
                    <div>
                        <form onSubmit={handleSubmit(Submit)} className={`${hidden ? 'hidden' : 'visible'} ] mt-5 flex flex-col gap-2 h-[150px] rounded-xl p-3`}>
                            <label htmlFor="">Add Topic :</label>
                            <input {...register("topic" , {required: true})} className='w-full p-3 bg-base-300 rounded-xl outline-none' name='topic' type="text" placeholder='Enter your Topic'/>
                            {errors.topic && <span className='text-red-500'>This field is required</span>}
                            <button type='submit' className='btn w-full mt-5 bg-black border-none text-white text-xl'>Add</button>

                        </form>
                        <div className='flex flex-col gap-2 mt-[30px]'>
                            {
                            TopicList.map((item,index)=>(
                                item.id === id ?
                                <div className='cursor-pointer hover:scale-105 hover:transition-transform hover:duration-300 border-[1px] border-[#0000002f] bg-base-200 px-[20px] py-[4px] text-2xl   rounded-[5px]'>
                                   <NavLink to={`/selfdocs/${item._id}`}><p key={index}>{item.data.topic}</p></NavLink>
                                </div>
                                 : ''
                            ))
                            }
                        </div>
                    </div>
                </div>

                
                <div className='col-span-9 w-full h-screen'>
                <h1 className='text-center text-5xl font-semibold mt-[30px]'>Doc's</h1>
                
                    
                </div>
                </div>

            ))
        }
    </div>
  )
}

export default SelfDocs