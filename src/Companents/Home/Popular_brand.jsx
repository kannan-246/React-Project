import React from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay,   Navigation} from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";


import { Container } from "react-bootstrap";
import { all_product, popular_brands } from '../../assets/asset';

const Popular_brand = () => {
  return (
    <>
      <h1 className='text-center mt-5'>Popular Brand</h1>
     <div className=" container pt-5">
        <Swiper
       
            
            breakpoints={{
              1024 : { slidesPerView : 5},
              768 : { slidesPerView : 3},
              320 : { slidesPerView : 1}
    
            }}
          slidesPerView={5}
          spaceBetween={20}
          modules={[Autoplay ]}
         
          autoplay={{ delay: 1000 }}
          speed={1000}
          loop={true}
        >
         {popular_brands.filter(a => a.cataegories === "popular_brand").map((item , index) => (
          <SwiperSlide key = {index}>
            <div className="card border-0 shadow-sm h-100">
              <img src={item.img} alt="" />
            </div>
          </SwiperSlide>
         ))}
        </Swiper>
        </div>

    </>
  )
}

export default Popular_brand