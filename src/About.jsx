import React from "react";
import { Link } from "react-router-dom";
const About = () => {
    return (
        <>
            <div className="bg-slate-900 h-auto w-auto lg:h-auto w-auto px-[2vw] md:h-auto ">
                <div className="flex py-0  lg:gap-5 py-3">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="grey" className="mt-2 h-8 -ml-2 lg:h-8" >
                        <path fill-rule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm11.378-3.917c-.89-.777-2.366-.777-3.255 0a.75.75 0 0 1-.988-1.129c1.454-1.272 3.776-1.272 5.23 0 1.513 1.324 1.513 3.518 0 4.842a3.75 3.75 0 0 1-.837.552c-.676.328-1.028.774-1.028 1.152v.75a.75.75 0 0 1-1.5 0v-.75c0-1.279 1.06-2.107 1.875-2.502.182-.088.351-.199.503-.331.83-.727.83-1.857 0-2.584ZM12 18a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z" clip-rule="evenodd" />
                    </svg>
                    <span className="font-bold text-[20px] mt-2  lg:text-[30px] ">About Me</span>
                    <Link to="/">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="grey" className="h-8 ml-[45vw] lg:ml-[75vw] mt-2 ">
                            <path d="M11.47 3.841a.75.75 0 0 1 1.06 0l8.69 8.69a.75.75 0 1 0 1.06-1.061l-8.689-8.69a2.25 2.25 0 0 0-3.182 0l-8.69 8.69a.75.75 0 1 0 1.061 1.06l8.69-8.689Z" />
                            <path d="m12 5.432 8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75V21a.75.75 0 0 1-.75.75H5.625a1.875 1.875 0 0 1-1.875-1.875v-6.198a2.29 2.29 0 0 0 .091-.086L12 5.432Z" />
                        </svg>
                    </Link>

                </div>
                <div className="writeup">
                    <p className="text-md  font-medium leading-relaxed ">Hi, I'm Owen - a passionate web developer who loves turning ideas into clen, functional, visually appealing digital experiences. I specialize in building responsive  websites and web applications using modern technologies like HTML,CSS,JAVASCRIPT, REACT TAILWIND CSS, and backend tools when needed.
                        I enjoy working accross full development process - from structuring layouts and designing smoother user interfaces to writing clean, maintainable code.
                    </p>
                    <Link to="/message"><button className="h-8 w-auto border border-white py-1 mt-2 rounded-sm px-3 font-bold">Message Me</button></Link>
                </div>
                <div className="hero mt-[15vh]">
                    <span className="text-xl font-bold">You can trust me on:</span>
                    <br />
                    <div className="flex gap-2 flex-wrap lg:w-[30vw]">
                        <span className="font-bold mt-1">Frontend:</span>
                        <div className="h-5 bg-blue-300/10 backdrop-blur-xl shadow-xl w-15 px-2 pb-2 mt-2 rounded-2xl">
                            <p className="font-medium text-blue-400" >HTML</p>
                        </div>
                        <div className="h-5 bg-blue-300/10 backdrop-blur-xl shadow-xl w-15 px-2 pb-2 mt-2 rounded-2xl">
                            <p className="font-medium text-blue-400" >CSS</p>
                        </div>
                        <div className="h-5 bg-blue-300/10 backdrop-blur-xl shadow-xl w-27 px-2 pb-2 mt-2 rounded-2xl">
                            <p className="font-medium text-blue-400" >Javascript</p>
                        </div>
                        <div className="h-5 bg-blue-300/10 backdrop-blur-xl shadow-xl w-29 px-2 pb-2 mt-2 rounded-2xl">
                            <p className="font-medium text-blue-400" >Bootstrap5</p>
                        </div>

                    </div>
                    <div className="flex gap-2 flex-wrap lg:w-[30vw] mt-2">
                        <span className="font-bold mt-1">UI Design:</span>
                        <div className="h-5 bg-blue-300/10 backdrop-blur-xl shadow-xl w-15 px-2 pb-2 mt-2 rounded-2xl">
                            <p className="font-medium text-blue-400" >React</p>
                        </div>
                        <div className="h-5 bg-blue-300/10 backdrop-blur-xl shadow-xl w-30 px-2 pb-2 mt-2 rounded-2xl">
                            <p className="font-medium text-blue-400" >Tailwind CSS</p>
                        </div>
                    </div>
                    <div className="flex gap-2 flex-wrap lg:w-[30vw] mt-2">
                        <span className="font-bold mt-1">Backend(Basis):</span>
                        <div className="h-5 bg-blue-300/10 backdrop-blur-xl shadow-xl w-20 px-2 pb-2 mt-2 rounded-2xl">
                            <p className="font-medium text-blue-400" >Node JS</p>
                        </div>
                        <div className="h-5 bg-blue-300/10 backdrop-blur-xl shadow-xl w-15 px-2 pb-2 mt-2 rounded-2xl">
                            <p className="font-medium text-blue-400" >Flask</p>
                        </div>
                        <div className="h-5 bg-blue-300/10 backdrop-blur-xl shadow-xl w-20 px-3 pb-2 mt-2 rounded-2xl">
                            <p className="font-medium text-blue-400" >MYSQL</p>
                        </div>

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

export default About 