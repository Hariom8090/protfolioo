import React from 'react'
import { useForm } from "react-hook-form";

function Contact() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm()

  const onSubmit = (data) => console.log(data)

  return (
    <>
    <div name ="Contacts" className='max-w-screen-2xl container max-auto px-4 pt-20 '>
      <h1 className='text-3xl text-sime-bold font-serif'>Contact me</h1>
      <p className='font-sans mx-5'>please fill out the form below to cantact me</p>
      <div className='space-y-4 pt-4  justify-items-center'>
      <form action="" 
      onSubmit={handleSubmit(onSubmit)}
      className=' border-[2px] rounded-lg shadow-lg p-1 cursor-pointer md:w-96'>
        <table >
          <h1 className='font-bold mx-4 space-y-4'>send your message</h1>
          <div className='flex flex-col mb-1 pt-5 mx-4'>
            <label className='block text-gray-700 font-bold' htmlFor="">full name</label>
            <input
             {...register("name", { required: true })}
            className='h-10 appearance-none text-white rounded-lg shadow-lg border-rounded bg-slate-700 px-2 text-gray leading-tight focus:outline-none focus:shadow-outline' 
            type="text"
            id='name'
            name='name'
             placeholder='Enter your name' />
             {errors.name && <span className='text-red-600'>This field is required</span>}
             <br />
           </div>
            
            <div className='flex flex-col mb-1 mx-4'>
            <label className='block text-gray-700 font-bold ' htmlFor="">Email</label>
            <input
            {...register("email", { required: true })}

            className='h-10 shadow-lg  bg-slate-700 text-white rounded-lg appearance-none px-2 text-gray leading-tight focus:outline-none focus:shadow-outline'
             type="email" 
             id="email"
             name="email"
             placeholder='Enter your email' />
             {errors.email && <span className='text-red-600'>This field is required</span>}
             <br />
            </div>
            <div className='flex flex-col mb-1 mx-4'>
            <label className='block text-gray-700 font-bold' htmlFor="">Message</label>
            <textarea 
             {...register("message", { required: true })}
            className=' h-10 rounded-lg shadow-lg bg-slate-700 text-white appearance-none   px-2 text-gray leading-tight focus:outline-none focus:shadow-outline' 
            type="message"
            id='message'
            name='message'
            placeholder='Enter your message' />
            {errors.message && <span className='text-red-600'>This field is required</span>}
            <br />
            </div>
            
            <div className=' mx-4'>
            <button type='submit' className='bg-black text-white px-3 py-2 font-normal rounded-lg shadow-lg '>Send</button>
            </div>
        </table> 
      </form>
      </div>
      
    </div><br />
    <hr />
    </>
  )
}

export default Contact