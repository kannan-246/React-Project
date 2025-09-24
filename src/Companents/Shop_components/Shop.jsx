import React from 'react'
import { all_product } from '../../assets/asset'
import { useNavigate } from 'react-router-dom'

const MyShop = () => {

  const navigate = useNavigate()

  return (
    <>
    <div className="container">
          
            <h1 className="text-center m-5">SHOP </h1>
    
            <div className="row text-center">
              {all_product.filter(a => a.cataegories === "shop").map((value, index) => (
                <div className=" col-lg-3 col-md-6 col-12" key={index} onClick={() => navigate(`/dynamic/${value.id}`)}>
                  <img src={value.img} alt={value.name} className="img-fluid" />
                  <p className='text-muted'>{value.name}</p>
                  {/* <p className='text-muted '>{value.tilte}</p>   */}
                  <p className='text-muted'>{value.price}</p>
                  <button className='btn btn-dark text-light mb-3'>Add To Card</button>
                </div>
              ))}
            </div>
          </div>
    </>
  )
}

export default MyShop