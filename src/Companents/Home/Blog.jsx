import React from 'react';
import { all_product, Blog_page} from "../../assets/asset";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from 'swiper/modules';

import "swiper/css";
import "swiper/css/navigation";

const Blog = () => {
  return (
    <div className="container my-5">
      <h6 className="text-center text-muted mb-2">LATEST POSTS</h6>
      <h2 className="text-center fw-bold mb-4">Blog & Insights</h2>

      <Swiper
        
        spaceBetween={30}
        modules={[Autoplay]}
        autoplay={{ delay: 2000, }}
        speed={1000}
        loop={true}
        breakpoints={{
          0: { slidesPerView: 1 },    
          780: { slidesPerView: 2 },  
          1030: { slidesPerView: 3 }, 
        }}
      >
        {Blog_page.filter(a => a.cataegories === "Blog").map((value, index) => (
          <SwiperSlide key={index}>
            <div className="card border-0 shadow-sm h-100">
              <img src={value.img} alt={value.title} className="card-img-top img-fluid" />
              <div className="card-body">
                <p className="text-muted small">{value.title}</p>
                <h6 >{value.name}</h6>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Blog;
