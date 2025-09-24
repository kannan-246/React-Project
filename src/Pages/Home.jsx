import React from 'react'
import ControlledCarousel from '../Companents/Home/Carousel'
import MySwiper from '../Companents/Home/Swiper'
import New_Arrivals from '../Companents/Home/New_arrivals'
import Nevbar from '../Companents/Common_components/Nevbar'
import Blog from '../Companents/Home/Blog'
import Popular_brand from '../Companents/Home/Popular_brand'
import MyFooter from '../Companents/Common_components/Footer'
import MyGrid from '../Companents/Home/Grid_imgs'
import Popular from '../Companents/Home/Popular'





const Home = () => {
  return (
  <>
  <Nevbar />
  <ControlledCarousel />
  <MySwiper />
  <New_Arrivals />
  <Popular />
  <MyGrid />  
  <Popular_brand />
  <Blog />
  <MyFooter />
  

  
  </>
  )
}

export default Home