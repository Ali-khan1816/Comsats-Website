import React from 'react'
import './testimonials.css';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';
import user_1 from '../../assets/user-1.png'
import user_2 from '../../assets/user-2.png'
import user_3 from '../../assets/user-3.png'
import user_4 from '../../assets/user-4.png'

const Testimonials = () => {
  return (
    <div id='testimonails'>
        <Swiper  style={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        padding: "20px"
                      }}
          modules={[Navigation]}
          navigation
          spaceBetween={20}
          slidesPerView={2}
        >
          <SwiperSlide style={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        padding: "20px"
                      }}
                      >
            <div className="card">
              <div className='picture-discription'>
                    <img className='picture' src={user_1} alt="" />
                    <div className='name-discription'>
                        <h3>Eeman Noor</h3>
                        <p><br/>Comsats, Pakistan</p>
                    </div>
              </div>
              <p>
                Choosing to pursue my studies at Edusity has been a life-changing decision. 
                The welcoming environment, innovative learning methods, and dedicated faculty 
                have provided me with the skills and confidence to excel in both academics and personal growth.
              </p>
            </div>
          </SwiperSlide>

          <SwiperSlide style={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        padding: "20px"
                      }}
                      >
            <div className="card">
              <div className='picture-discription'>
                    <img className='picture' src={user_2} alt="" />
                    <div className='name-discription'>
                          <h3>Ali Muhammad</h3>
                          <p>Comsats, Pakistan</p>
                    </div>
              </div>
              <p>
                Choosing to pursue my studies at Edusity has been a life-changing decision. 
                The welcoming environment, innovative learning methods, and dedicated faculty 
                have provided me with the skills and confidence to excel in both academics and personal growth.
              </p>
            </div>
          </SwiperSlide>

          <SwiperSlide style={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        padding: "20px"
                      }}
                      >
            <div className="card">
                       <div className='picture-discription'>
                            <img className='picture' src={user_4} alt="" />
                              <div className='name-discription'>
                                  <h3>Hasnain Zia</h3>
                                  <p>Comsats, Pakistan</p>
                              </div>
                        </div>
              <p>
                Choosing to pursue my studies at Edusity has been a life-changing decision. 
                The welcoming environment, innovative learning methods, and dedicated faculty 
                have provided me with the skills and confidence to excel in both academics and personal growth.
              </p>
            </div>
          </SwiperSlide>

          <SwiperSlide style={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        padding: "20px"
                      }}
                      >
            <div className="card">
              <div className='picture-discription'>
                    <img className='picture' src={user_3} alt="" />
                      <div className='name-discription'>
                          <h3>Maryam</h3>
                          <p>Comsats, Pakistan</p>
                      </div>
              </div>
              <p>
                Choosing to pursue my studies at Edusity has been a life-changing decision. 
                The welcoming environment, innovative learning methods, and dedicated faculty 
                have provided me with the skills and confidence to excel in both academics and personal growth.
              </p>
            </div>
          </SwiperSlide>
        </Swiper>
        </div>
  )
}

export default Testimonials;
