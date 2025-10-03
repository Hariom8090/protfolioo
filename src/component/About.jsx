import React from 'react'

function About() {
  return (
   <>
   <div name ="About"
    className='max-w-screen-2xl container max-auto px-4 pt-20'>
    <h1 className='text-3xl text-semi-bold'>About</h1>
    <p className='font-serif'>Passionate Web Developer with strong skills in MERN Stack (MongoDB, Express.js, React, Node.js). Experienced in
     building responsive, scalable, and user-friendly web applications. Adept in front-end and back-end
     development, problem-solving, and UI/UX design. Seeking to contribute my technical expertise and innovative
     mindset to dynamic projects.</p><br />
      <h1 className='text-2xl text-semi-bold text-green-600 underline font-serif'>Schooling read</h1>
      <p className='font-serif'>I have completed 10th and 12th from jeevan jyoti publi school visunpur kala chandauli my passing year 2020 and 2022.</p>
      <a href=""><button className='border-[2px] rounded-lg shadow-lg p-1 cursor-pointer bg-green-400 text-white '>click the button to visit the my School</button></a>

      <h1 className='text-2xl font-serif text-green-600 underline'>skills</h1>
      <p>
        <span className='font-serif'> Frontend:HTML, CSS, JavaScript, React, Bootstrap</span> <br />
        <span className='font-serif'>Backend:Node.js, Express.js </span> <br />
        <span className='font-serif'>Programming: C Language, JavaScript , java</span><br />
        <span className='font-serif'> Tools:Git, GitHub, VS Code</span><br />
        <span className='font-serif'> Other:Web Accessibility, UI/UX Design, Color Theory</span>
      </p>
      <h1 className='text-2xl text-semi-bold text-green-600 underline font-serif'>Achivment</h1>
      <p className='font-serif'>code soft (03/2024 -04/2024) <br />
  virtual internship program at code soft in web Development</p><br />
   </div>
   <hr />
   </>
  )
}

export default About