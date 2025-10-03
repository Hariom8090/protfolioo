import React from 'react'
import css from '../../public/css.jpg';
import express from "../../public/express.png";
import html from "../../public/html.png";
import java from "../../public/java.png";
import javascript from "../../public/javascript.png";
import mongodb from "../../public/mongodb.jpg";
import node from "../../public/node.png";
import oracle from "../../public/oracle.png";
import reactjs from "../../public/reactjs.png";
import spring from "../../public/spring.png";
import springBoot from "../../public/springBoot.jpg"

function Portfolio() {
  const cardItem =[
    {
      id:1,
      logo:css,
      name:"css"
    },
    {
      id:2,
      logo:express,
      name:"express"
    },
    {
      id:3,
      logo:html,
      name:"html"
    },
    {
      id:4,
      logo:java,
      name:"Java"
    },
    {
      id:5,
      logo:javascript,
      name:"javascript"
    },
    {
      id:6,
      logo:mongodb,
      name:"mongodb"
    },
    {
      id:7,
      logo:node,
      name:"node"
    },
    {
      id:8,
      logo:oracle,
      name:"oracle"
    },
    {
      id:9,
      logo:reactjs,
      name:"reactjs"
    },
    {
      id:10,
      logo:spring,
      name:"spring"
    },
    {
      id:11,
      logo:springBoot,
      name:"springBoot"
    },
  ]
  return (
   <>
    <div name ="portfolio" className='max-w-screen-2xl container max-auto px-4 pt-20'>
    <h1 className='text-3xl text-semi-bold'>Portfolio</h1>
    <span className='underline text-green-400 font-extrabold'>featured project</span>
    <div className='grid grid-cols-1 md:grid-cols-4 gap-2 pt-5'>
      {
        cardItem.map(({id,logo,name})=>(
          <div className='md:w-[300px] md:h-[300px] border-[2px] rounded-lg shadow-lg p-1 cursor-pointer hover:scale-110 duration-200' key={id}>
            <img src={logo} alt=""  className='w-[120px] h-[120px] p1 rounded-full border-[2px]'/>
            <div className='text-green-500 font-bold text-2xl'>{name}</div>
            <p className='font-serif'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia vero amet nam quam nisi aperiam, </p>
            <div className='space-x-5'>
              <button className='border-[2px] rounded-lg shadow-lg p-1 cursor-pointer bg-green-500 text-white '>video</button>
              <button className='border-[2px] rounded-lg shadow-lg p-1 cursor-pointer bg-blue-700 text-white '>source code</button>
            </div>
          </div>
          
        ))
      }
    </div>
    </div>
    <br />
    <hr />

   </>
  )
}

export default Portfolio