import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
const Home = () => {
    return (
        <>
            <div className="bg-slate-900 h-auto w-auto">
                <div className=" py-[5vh] px-[5vw]  lg:p-[20vh]  ">
                    <p className="text-center font-bold font-poppins text-[20px] lg:text-[40px] ">Hey, I Am Owen Daniel</p>
                    <p className="text-center text-[30px] font-bold mt-4">A Frontend Designer</p>
                    <p className="text-center mt-4 font-medium">I'm a passionate Frontend Web Developer who loves building clean, modern and professional websites.
                        I focus on turning ideas into smooth user experiences using today's best web tools.</p>
                    <div className=" logos flex gap-5 mt-5 ml-[45%]">
                        <svg xmlns="www.w3.org" viewBox="0 0 24 24" fill="grey" className="h-9">
                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.305-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.871.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.614.812.578 4.768-1.586 8.205-6.084 8.205-11.387c0-6.627-5.373-12-12-12z" />
                        </svg>
                    </div>
                    <div className="btns  mt-5 ml-[22%] flex gap-7 lg:ml-[38%] ">
                        <Link to="/about"><motion.button initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="bg-transparent border border-white font-bold rounded-sm h-[7vh] w-[25vw] lg:w-[10vw]" >About</motion.button></Link>
                        <Link to="/project">  <motion.button initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="bg-transparent border border-white font-bold rounded-sm h-[7vh] w-[25vw] lg:w-[10vw]">Project</motion.button></Link>
                    </div>

                    <hr className="mt-30 md:mt-20" />
                    <div className=" block text-center  lg:flex  justify-center gap-5 items-center">
                        <span className="text-sm font-medium text-gray-500 py-5">© 2024 Owen. All rights reserved.</span>
                        <p className="text-sm font-medium text-gray-500 py-5"><span className="font-bold">Email:</span>Owendan29@gmail.com</p>
                        <p className="text-sm font-medium text-gray-500 py-5"><span className="font-bold">Phone:</span>09018463098</p>
                        <p className="text-sm font-medium text-gray-500 py-5"><span className="font-bold">Location:</span>Abia State, NIG</p>
                    </div>
                </div>
            </div>
        </>
    )
}
export default Home