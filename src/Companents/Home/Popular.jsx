import React from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay,   Navigation} from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";


import { Container } from "react-bootstrap";
import { all_product } from '../../assets/asset'


const Popular = () => {
  return (
    <>
    <p className='text-center mt-5'>Top Products</p>
     <h1 className='text-center '>Popular Product</h1>
     <div className=" container pt-5">
    <Swiper
   
        
        breakpoints={{
          1024 : { slidesPerView : 3},
          768 : { slidesPerView : 2},
          320 : { slidesPerView : 1}

        }}
      slidesPerView={3}
      spaceBetween={20}
      modules={[Autoplay ]}
     
      autoplay={{ delay: 1000 }}
      speed={1000}
      loop={true}
    >

     

     {all_product.filter(a => a.cataegories === "Popular_product").map((item , index) => (
      <SwiperSlide key = {index}>
        <div className="card border-0 shadow-sm h-100">
          <img src={item.img} alt={item.text} />
          <div className="card-body">
            <p className="text-muted small">{item.name}</p>
            <p className="text-muted small">{item.text}</p>
          </div>
        </div>
      </SwiperSlide>
     ))}
    </Swiper>
    </div>
    </>
  )
}

export default Popular