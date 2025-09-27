import React from 'react'
import {useForm} from 'react-hook-form'
import axios from 'axios'
function SkillAdd() {



    const {register , handleSubmit , formState: {errors} ,reset} = useForm()
    const onSubmit = (data)=>{
        console.log(data)
        axios.post('http://localhost:3000/card' , data)
        reset()
        
    }







  return (
    <div className='flex flex-col w-full mt-[150px] justify-center items-center'>
        <h1 className='text-4xl mb-5 font-bold underline'>Add My Skill</h1>
        <form onSubmit={handleSubmit(onSubmit)} className='w-[600px] flex flex-col gap-5'>
            <div className='flex flex-col gap-2'>
                <label htmlFor="">Image :</label>
                <input name='image' {...register('image')} className='w-full bg-gray-200 px-[20px] py-[6px] rounded-[5px] border-none outline-none' type="text" placeholder='Enter your image' />
            </div>

            <div className='flex flex-col gap-2'>
                <label htmlFor="">Title :</label>
                <input name='title' {...register('title')} className='w-full bg-gray-200 px-[20px] py-[6px] rounded-[5px] border-none outline-none' type="text" placeholder='Enter your Title' />
            </div>

            <div className='flex flex-col gap-2'>
                <label htmlFor="">Details :</label>
                <input name='details' {...register('details')} className='w-full bg-gray-200 px-[20px] py-[6px] rounded-[5px] border-none outline-none' type="text" placeholder='Enter your Details' />
            </div>


            <div className='flex flex-col gap-2'>
                <label htmlFor="">Section :</label>
                {/* <input name='section' {...register('section')} className='w-full bg-gray-200 px-[20px] py-[6px] rounded-[5px] border-none outline-none' type="text" placeholder='Enter your Section' /> */}


                <select name="section" id="" {...register("section")}>
                    <option value="know">Know</option>
                    <option value="learning">Learning</option>
                </select>
            </div>

            <button type='submit' className='btn bg-black text-white text-2xl rounded-[5px] py-5 border-none'>Add</button>
        </form>
    </div>
  )
}

export default SkillAdd