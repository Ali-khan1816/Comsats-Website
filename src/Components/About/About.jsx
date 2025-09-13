import React from 'react'
import './About.css'
import about_img from '../../assets/about.png'
import play_icon from '../../assets/play-icon.png'

const About = () => {
  return (
    <div id='about' className='about'>
        <div className="about-left">
            <img src={about_img} className='about-img'/>
            <img src={play_icon} className='play_icon'/>
        </div>
        <div className="about-right">
            <h3>ABOUT UNIVERSITY</h3>
            <h2>Naturing Tomorrow's Leader Today</h2>
            <p>COMSATS University Abbottabad (CUI) is one of the leading campuses
               of COMSATS University Islamabad, dedicated to providing world-class education and research opportunities. 
               Established to foster innovation and excellence, CUI Abbottabad offers a wide range of undergraduate and
                postgraduate programs in engineering, computing, management sciences, and more. <br/>With state-of-the-art facilities,
                 experienced faculty, and a vibrant campus life, COMSATS aims to produce skilled professionals who contribute to 
                 technological and socio-economic development at national and global levels.<br/>  The campus emphasizes research-driven learning,
                  industry linkages, and entrepreneurship to equip students with practical skills.It also encourages extracurricular 
                  and co-curricular activities to promote personal growth and leadership qualities. By combining academic rigor with innovation, 
              CUI Abbottabad continues to shape future leaders who can meet the challenges of an evolving world.
            </p>
        </div>
      
    </div>
  )
}

export default About
