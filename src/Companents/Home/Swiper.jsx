import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay,} from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";


import { Container } from "react-bootstrap";
import { all_product, swiper, swipers,  } from "../../assets/asset";



const MySwiper = () => {
  return (
    // <div className="container pt-5">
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
     {swipers.filter(a => a.cataegories === "swiper").map((item , index) => (
      <SwiperSlide key = {index}>
        <div className="card border-0 shadow-sm h-100">
          <img src={item.img} alt={item.text} />
          <div className="card-body">
            <p className="text-muted small">{item.text}</p>
          </div>
        </div>
      </SwiperSlide>
     ))}
    </Swiper>
    </div>
  );
};

export default MySwiper;