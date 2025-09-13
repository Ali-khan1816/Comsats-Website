import React from 'react'
import './Campus.css';
import gallery_1 from '../../assets/gallery-1.png';
import gallery_2 from '../../assets/gallery-2.png';
import gallery_3 from '../../assets/gallery-3.png';
import gallery_4 from '../../assets/gallery-4.png';
import dark_arrow from '../../assets/dark-arrow.png'


const Campus = () => {
  return (
    <div id='campus' >
        <div className='campus-section'>
            <div >
                <img className='photo' src={gallery_1} />
            </div>
            <div >
                <img className='photo' src={gallery_2} />
            </div>
            <div >
                <img className='photo' src={gallery_3} />
            </div>
            <div>
                <img className='photo' src={gallery_4} />
            </div>
        </div>
        <div className='btnclass'>
          <button className='btnn' >See more here<img src={dark_arrow}></img></button>
        </div>
    </div>
  )
}

export default Campus
