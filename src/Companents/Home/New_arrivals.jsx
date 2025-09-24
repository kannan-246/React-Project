import React from 'react'
import { all_product } from '../../assets/asset';
import { useNavigate } from 'react-router-dom';



const New_Arrivals = () => {

  const navigate = useNavigate()

  return (
    <>
      <div className="container">
        <p className="text-center pt-3 text-muted">LATEST PRODUCTS</p>
        <h1 className="text-center">New Arrivals</h1>

        <div className="row text-center">
          {all_product.filter(a => a.category === "New Arrivals").map((value, index) => (
            <div className=" col-lg-3 col-md-6 col-12" key={index} onClick={() => navigate(`/dynamic/${value.id}`)}>
              <img src={value.img} alt={value.name} className="img-fluid" />
              <p className='text-muted'>{value.name}</p>
               <p>{value.desc}</p>  
              <p className='text-muted'>${value.price}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default New_Arrivals;