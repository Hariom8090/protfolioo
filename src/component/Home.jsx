import React from 'react'
import { FaFacebook } from "react-icons/fa";
import { FaWhatsappSquare } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaGithubSquare } from "react-icons/fa";
import { FaReact } from "react-icons/fa6";
import { SiMongodb } from "react-icons/si";
import { SiExpress } from "react-icons/si";
import { SiNodedotjs } from "react-icons/si";
import {ReactTyped } from "react-typed";
function Home() {
  return (
   <>
<div name ="Home"
 className='max-w-screen-2xl container max-auto px-4 pt-20  '>
  <div className='flex flex-col md:flex-row '>
      <div className='md:w-1/2 mt-12 md:mt-24 order-2 md:order-1'>
        <span>Welcome In My Feed</span><br />
        <div className='flex space-x-1 text-1xl md:text-4xl'>
          <h1>Hello,I'm a</h1>
         {/*  <span className='text-red-600 font-bold'>Developer</span>*/}
        <ReactTyped 
        className='text-red-600 font-bold'
        strings={["Developer","Programmer","coder"]}
        backSpeed={50}
        typeSpeed={40}
        loop ={true}
        />
        </div>
        <br />
        <p className='text-inherit md:text-md text-justify font-serif '> Passionate Web Developer with strong skills in MERN Stack (MongoDB, Express.js, React, Node.js). Experienced in
     building responsive, scalable, and user-friendly web applications. Adept in front-end and back-end
     development, problem-solving, and UI/UX design. Seeking to contribute my technical expertise and innovative
     mindset to dynamic projects.</p>
     <br />
     {/* social midea*/}
     <div className='flex flex-col   md:flex-row md:space-x-2  '>
     <div className='w-full md:w-1/2 space-y-2 justify-items-center'>
        <h1 className='text-center'>Availeble on</h1>
        <ul className='flex space-x-2 md:space-x-5 '>
         <a href="https://www.facebook.com/" target="_blank"> <li><FaFacebook className='text-2xl cursor-pointer  hover:scale-50 duration-200 rounded-full  border-[1px]' /></li></a>
         <a href=""> <li><SiMongodb className='text-2xl cursor-pointer  hover:scale-50 duration-200  rounded-full border-[1px]'/></li></a>
          <a href=""><li><FaLinkedin className='text-2xl cursor-pointer  hover:scale-50 duration-200 rounded-full  border-[1px]' /></li></a>
          <a href=""><li><FaGithubSquare className='text-2xl cursor-pointer  hover:scale-50  duration-200  rounded-full border-[1px]' /></li></a>
        </ul>
     </div>
      <div className='w-full  md:w-1/2 pt-3 md:pt-0 space-y-2 justify-items-center '>
        <h1 className='text-center'>Currently working on </h1>
        <ul className='flex space-x-2 md:space-x-5'>
             <li><FaReact className='text-2xl cursor-pointer hover:scale-50 duration-200 rounded-full border-[1px]' /></li>
             <li><FaWhatsappSquare  className='text-2xl cursor-pointer hover:scale-50 duration-200 rounded-full border-[1px]'/></li>
            <li><SiExpress className='text-2xl cursor-pointer hover:scale-50 duration-200 rounded-full border-[1px]' /></li>
            <li><SiNodedotjs  className='text-2xl cursor-pointer hover:scale-50 duration-200 rounded-full border-[1px]' /></li>
          </ul>
      </div>

     </div>
     
      </div>
      <div className='md:w-1/2 order-1 mt-10 md:ml-20'>
         <img src="hariom.jpeg" className='rounded-full md:w-[400px] md:h-[400px]' alt="" />
      </div>
      </div>
    </div>
    <hr />
   </>
  )
}

export default Home