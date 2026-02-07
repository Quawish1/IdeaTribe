import React from 'react'
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <>
      <section className="box rounded-b-[90px] py-20 min-h-screen text-white flex items-center">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-7 items-center">

          <div className="flex flex-col items-center md:items-end p-4">
            <motion.div
              className="flex flex-col items-end"
              initial={{ opacity: 0, y: 0 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 5 }}
            >
              <div className="text-[#F9F9F9] flex flex-col items-center md:items-end">
                <h2 className="text-[40px] md:text-[60px] lg:text-[80px]">
                  Be
                </h2>
                <h2 className="text-[40px] md:text-[60px] lg:text-[80px] font-bold">Skilltastic!</h2>

                <h3 className="mt-1 text-[12px] md:text-[13px] text-center md:text-right">
                  BUILD, VALIDATE & STRENGTHEN YOUR CYBER SKILLS.
                </h3>
                <h3 className="text-[12px] md:text-[15px] text-center md:text-right">Open doors to resilient careers and future-ready opportunities.</h3>
              </div>
            </motion.div>

            <motion.button
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              // whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="mt-5 md:mt-8 bg-[#0000FF] hover:bg-blue-800 px-8 py-3 rounded-[5px] border-2 border-[#323539] font-semibold"
            >
              Get Started →
            </motion.button>
          </div>

          <motion.img
            initial={{ opacity: 0, x: 0 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 5 }}
            src="/hero.png"
            alt=""
            className="w-full p-4"
          />
        </div>
      </section>
      <section className="intro relative text-center py-28 text-white">
        <div className="absolute inset-0 bg-[url('/waves.png')] bg-fixed bg-cover opacity-30" />
        <h2 className="relative text-[30px] md:text-[33px] lg:text-[40px] font-bold">
          Three steps. A million possibilities.
        </h2>
      </section>
    </>
  );
}

export default Hero
