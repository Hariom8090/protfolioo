import React, { useState } from 'react'
import { CgMenu } from "react-icons/cg";
import { RxCross2 } from "react-icons/rx";
import {Link} from "react-scroll"
function Navbar() {
  const [menu,setMenu] = useState(false)
  return (
    <>
   
   <div className="navbar bg-base-100 shadow-md max-w-screen-2xl px-4 fixed">
  <div className="flex-1 ">
    <a className="">PortFolio</a>
  </div>
  <div>
    <Link to={Text}
    smooth ={true}
    duration={500}
    offset={-70}
    activeClass='active'>
    <ul className='hidden md:navbar space-x-8'>
    <li>Home</li>
      <li>About</li>
      <li>portfolio</li>
      <li>Skills</li>
      <li>Contacts</li>
      <li>Expereanc</li>
    </ul>
    </Link>
  </div>
    <div className='md:hidden' onClick={()=>setMenu(!menu)} >
      {menu?< RxCross2 size={30}/>:<CgMenu size={30}/>}
    </div>

  <div className="flex-none gap-2">
    <div className="hidden  md:form-control">
      <input type="text" placeholder="Search" className="input input-bordered w-24 md:w-auto" />
    </div>
    <div className="dropdown dropdown-end">
      <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
        <div className=" md:w-10 rounded-full">
          <img src="hariom.jpeg" />
        </div>
      </label>
      <ul tabIndex={0} className="mt-3 z-[1] p-2 shadow menu menu-sm dropdown-content bg-base-100 rounded-box w-52">
        <li>
          <a className="justify-between">
            Profile
            <span className="badge">New</span>
          </a>
        </li>
        <li><a>Settings</a></li>
        <li><a>Logout</a></li>
      </ul>
    </div>
  </div>
</div>
<div className=' md:hidden text-center pt-20'>
      <div className='  w-full  rounded-md fixed  bg-slate-300'>
        {menu &&(
          <ul className=" items-center justify-center space-y-4">
          <li>Home</li>
          <li>About</li>
          <li>portfolio</li>
          <li>Skills</li>
          <li>Contacts</li>
          <li>Expereanc</li>
         </ul>
        )}
       </div>
</div>
   
    </>
  )
}

export default Navbar