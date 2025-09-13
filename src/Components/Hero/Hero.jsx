import React from 'react'
import './Hero.css'
import dark_arrow from '../../assets/dark-arrow.png'

const Hero = () => {
  return (
    <div id='home' className='hero container'>
        <div className="hero-text">
            <h1>Welcome to COMSATS University Abbottabad</h1>
            <p>Empowering students with knowledge, research, and innovation for a brighter future.</p>
            <button className='btn'>Explore More <img  src={dark_arrow}></img></button>
        </div>
    </div>
  )
}

export default Hero
