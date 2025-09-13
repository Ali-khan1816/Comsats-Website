import React from 'react'
import './Contact.css';
import mag_icon from '../../assets/msg-icon.png';
import mail_icon from '../../assets/mail-icon.png';
import phone_icon from '../../assets/phone-icon.png';
import location_icon from '../../assets/location-icon.png'
import { useState } from 'react';

const Contact = () => {
          const [formData, setFormData]= useState({
                                    name: "",
                                    phone:"",
                                    email:"",
                                    massage:""
                                  });
 const hendleChange =(e)=>{
  const{ name, value} = e.target;
   setFormData({
    ...formData, 
    [name]: value
  });
 }

 const hendleSubmit=(e)=>{
      e.preventDefault();
      console.log("submit Form Data", formData);
      setFormData({
                  name:"",
                  phone:"",
                  email:"",
                  massage:""
                  })
 }
  return (
    <div className='contact-section' id='contact'>
      <div className='contact-left'>
          <h2 className='mge-icon'> Send us a message<img  src={mag_icon} alt="" /></h2><br/><br/>
          <p>
            Feel free to reach out through contact form or find our contact information below. Your feedback, 
            questions, and suggestions are important to us as we strive to provide exceptional service to our university community.
          </p>
          <br/><br/>
          <p className='mge-icon'>
            <img src={mail_icon}/>
            alimuhammadk360@gmail.com
          </p>
          <br/><br/>
          <p className='mge-icon'>
            <img src={phone_icon}/>
            +923175585860
          </p>
          <br/><br/>
          <p className='mge-icon'>
            <img src={location_icon}/>
            Mundia Complex, Abbottabad, 22010, Pakistan
          </p>
          <br/><br/>

      </div>
      <div className='contact-right'>
        <form  onSubmit={hendleSubmit}>
          <label>Your Name</label><br/>
          <input  className='lebelArea'
              type="text"
              name="name"
              value={formData.name}
              onChange={hendleChange}
              required
            />
            <br/>
          <label>Phone Number</label><br/>
          <input className='lebelArea'
              type="number"
              name="phone"
              value={formData.phone}
              onChange={hendleChange}
              required
            />
            <br/>
          <label>Your Email</label><br/>
          <input className='lebelArea' 
              type="email"
              name="email"
              value={formData.email}
              onChange={hendleChange}
              required
            />
            <br/>
          <label>Write your massage here</label><br/>
          <textarea className='lebelArea'
                  name="massage"
                  value={formData.massage}
                  onChange={hendleChange}
                  required
                  rows="5"   
                  cols="40"  
          />
            <br/>
            <button className='btnn' type='submit'>Submit Now</button>
        </form>

      </div>
    </div>
  )
}

export default Contact
