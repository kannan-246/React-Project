import React from 'react'
import { dinamic } from '../../assets/asset'

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay,} from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";


import { Container } from "react-bootstrap";
import { all_product,  } from "../../assets/asset";
import { useParams } from 'react-router-dom';

const Dinamic = () => {
   
  const { id } = useParams()

  var selectedProduct = all_product.find(a => a.id === Number(id))
  
  return (
    <><div className="text-center my-5" id='angertag'>
    <span ><a href="/">Home/</a><a href="/shop">Shop</a></span>
    </div>
    <div className="container" id=''>
            <div className="row ">
            <div className="">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 d-flex">
            <img src={selectedProduct.img} alt={selectedProduct.name} height={500} className="rounded-xl shadow-lg w-100 " />
            <div className="m-5">
                <h1 className="text-2xl font-bold mb-2">{selectedProduct.name}</h1>
                <p className="text-lg text-gray-600 mb-3">{selectedProduct.price} </p>
                <hr />
                <p className="text-gray-500 mb-4"> {selectedProduct.desc} </p>
    
                <button className="bg-dark text-light p-2 ">Add To Card</button> <br/><br />
                <i className="ri-heart-line d-lg-block d-none"> Add To Wishlist</i>
                
                <div className="d-flex gap-5 text-secondry my-4">
                  <div>
                    <p>Cataegories</p>
                    <p>Tags</p>
                  </div>
                  <div>
                    <p>JACKETS</p>
                    <p> clothing, etc, fashion, m12, men, products </p>
                  </div>
                </div>
            
            </div>
        </div>
            </div>
        </div>


    </div>

{/*  */}

 <div className=" container pt-5">

         <h1 className='text-center mb-5'>Related Products</h1>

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
     {all_product.filter(a => a.cataegories === "shop").map((item , index) => (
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

    </>
  )
}

export default Dinamic