import React from 'react'
import './Hero.css'
import dark_arrow from '../../assets/dark-arrow.png'
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <div id='home' className='hero container'>
        <div className="hero-text">
            <motion.h1
          
      initial={{ opacity: 0, y: 50 }}   // start invisible and 50px lower
      whileInView={{ opacity: 1, y: 0 }}    // fade in and move to normal position
      transition={{ duration: 0.8, ease: "easeOut" }} // smooth animation
      viewport={{once: true}}
            >Welcome to COMSATS University Abbottabad</motion.h1>
            <p>Empowering students with knowledge, research, and innovation for a brighter future.</p>
            <button className='btn'>Explore More <img  src={dark_arrow}></img></button>
        </div>
    </div>
  )
}

export default Hero
