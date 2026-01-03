import React from "react";
import { Link } from "react-router-dom";
const Project = () => {
  return (
    <>
      <div className="bg-slate-900 h-auto px-[5vw] lg:px-[20vw] py-[10vh]">
        <Link to="/">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="grey" className="h-8 ml-[45vw] lg:ml-[75vw] -mt-8 ">
            <path d="M11.47 3.841a.75.75 0 0 1 1.06 0l8.69 8.69a.75.75 0 1 0 1.06-1.061l-8.689-8.69a2.25 2.25 0 0 0-3.182 0l-8.69 8.69a.75.75 0 1 0 1.061 1.06l8.69-8.689Z" />
            <path d="m12 5.432 8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75V21a.75.75 0 0 1-.75.75H5.625a1.875 1.875 0 0 1-1.875-1.875v-6.198a2.29 2.29 0 0 0 .091-.086L12 5.432Z" />
          </svg>
        </Link>
        <p className="font-bold text-[40px] text-center">Check out my works!!</p>
        <p className="text-2xl text-center font-medium">The goal was to create a fast, responsive, and visually appealing website that represents my personal brand.</p>

        <div className="flex gap-8 mt-5 w-full flex-wrap justify-center">
          <div className="h-auto  w-[90vw] bg-slate-800/60 p-7 backdrop-blur-md border border-white/10 rounded-lg lg:w-[30vw]">
            <img src="/images/project1.png" alt="" />
            <p><span className="font-bold text-[20px]">Name:Barista</span></p>
            <p><span className="font-bold text-[20px]">Tools used:HTML and CSS</span></p>
            <Link to="https://owen-daniel29.github.io/barista/"><button className="bg-transparent w-[70vw] h-[7vh] border border-white/20 font-bold text-center rounded-md ml-[2.5vw] lg:w-[20vw]">View</button></Link>
          </div>
          <div className="h-auto w-[90vw] bg-slate-800/60 p-7 backdrop-blur-md border border-white/10 rounded-lg lg:w-[30vw]">
            <img src="/images/project2.PNG" alt="" />
            <p><span className="font-bold text-[20px]">Name:Prevailing Computers</span></p>
            <p><span className="font-bold text-[20px]">Tools used:HTML and CSS</span></p>
            <Link to="https://owen-daniel29.github.io/PREVAILING-COMPUTERS-TRAINING-INSTITUTE-UMUAHIA/index.html"><button className="bg-transparent w-[70vw] h-[7vh] border border-white/20 font-bold text-center rounded-md ml-[2.5vw] lg:w-[20vw]">View</button></Link>
          </div>
          <div className="h-auto w-[90vw] bg-slate-800/60 p-7 backdrop-blur-md border border-white/10 rounded-lg lg:w-[30vw]">
            <img src="/images/project3.PNG" alt="" />
            <p><span className="font-bold text-[20px]">Name:JZ BANANA</span></p>
            <p><span className="font-bold text-[20px]">Tools used:HTML and CSS</span></p>
            <Link to="https://owen-daniel29.github.io/JZbanana/book.html"><button className="bg-transparent w-[70vw] h-[7vh] border border-white/20 font-bold text-center rounded-md ml-[2.5vw] lg:w-[20vw]">View</button></Link>
          </div>
        </div>
         <hr className="mt-30" />
                <div className="flex flex-wrap justify-center gap-1 lg:gap-5 items-center">
                    <span className="text-sm font-medium text-gray-500 py-5">© 2024 Owen. All rights reserved.</span>
                    <p className="text-sm font-medium text-gray-500 py-5"><span className="font-bold">Email:</span>Owendan29@gmail.com</p>
                    <p className="text-sm font-medium text-gray-500 py-5"><span className="font-bold">Phone:</span>09018463098</p>
                    <p className="text-sm font-medium text-gray-500 py-5"><span className="font-bold">Location:</span>Abia State, NIG</p>
                </div>
      </div>
    </>
  )
}
export default Project