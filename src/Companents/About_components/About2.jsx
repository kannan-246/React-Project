import React from 'react'
import { about_content, all_product } from '../../assets/asset'

const About2 = () => {
  return (
    <>
    <div className="container">
         
    <div className="row text-center">
        {about_content.filter(a => a.cataegories === "AboutContent").map((value, index) => (
        <div className=" col-lg-3 col-md-6 col-12" key={index}>
        <img src={value.img} alt={value.name} className="img-fluid" />
        <p className='text-muted'>{value.name}</p>
        <p>{value.desc}</p> 
        </div>
        ))}
        </div>
        </div>
    </>
  )
}

export default About2