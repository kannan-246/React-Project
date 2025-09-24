import React from 'react'
import { all_product, Logo,} from '../../assets/asset'
import Nav from 'react-bootstrap/Nav';
// import { NavLink } from 'react-bootstrap';


const Nevbar = () => {
  return (
    <>
    <div className="container d-flex text-center" id='navbar'>
    <div className='d-block d-lg-none'>
    <button className="navbar-toggler" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasstart">
    <i className="ri-menu-line"></i>
    </button>
    </div>
    <div>
    <img src={Logo.Img1} alt="" height={40} />
    </div>
    <div className="d-lg-block d-none p-3"  id='menus'>
   
    <Nav className="gap-3">
    <Nav.Link href="/">HOME</Nav.Link>
    <Nav.Link href="/SHOP">SHOP</Nav.Link>
    <div className="btn-group">
    <button className='dropdown-toggle'id='dropdown' type="button" data-bs-toggle="dropdown" ><Nav.Link href="/pages">PAGES</Nav.Link></button>  
    <ul className="dropdown-menu">
    <Nav.Link href='/about' >About</Nav.Link>
    <Nav.Link href='/FAQ' >FAQ</Nav.Link>
    </ul>
    </div>
    <Nav.Link href="/blog">BLOG</Nav.Link>
    <Nav.Link href="/contact-us">CONTACT US</Nav.Link>
    </Nav>
    </div>
    <div className='d-flex gap-3'>
        <i className="ri-user-line " data-bs-toggle="offcanvas" data-bs-target="#offcanvasRight"></i>
        <i className="ri-search-line " data-bs-toggle="offcanvas" data-bs-target="#offcanvasTop"></i>
        <i className="ri-heart-line d-lg-block d-none"></i>
        <i className="ri-shopping-bag-line" data-bs-toggle="offcanvas" data-bs-target="#offcanvasRightcart"></i>
    </div>
    </div>
    
    {/* toggle offcanvas */}
    <div className="offcanvas offcanvas-start" tabIndex={-1} id="offcanvasstart" aria-labelledby="offcanvasTopLabel">
    <div className="offcanvas-header">
    <button type="button" className="btn-close text-reset" data-bs-dismiss="offcanvas" aria-label="Close"></button>
    </div>
    <div className="offcanvas-body">
    <Nav className=" gap-3" id='menu'>
    <Nav.Link href="/">HOME</Nav.Link>
    <Nav.Link href="/SHOP">SHOP</Nav.Link>
    <div className="btn-group">
    <button className='dropdown-toggle'id='dropdown' type="button" data-bs-toggle="dropdown" ><Nav.Link href="/pages">PAGES</Nav.Link></button>  
    <ul className="dropdown-menu">
    <Nav.Link href='/about' >About</Nav.Link>
    <Nav.Link href='/FAQ' >FAQ</Nav.Link>
    </ul>
    </div>
    <Nav.Link href="/blog">BLOG</Nav.Link>
    <Nav.Link href="/contact">CONTACT US</Nav.Link>
    </Nav>
    </div>
</div>



{/* user icon offcanvas */}
<div className="offcanvas offcanvas-end" tabIndex={-1} id="offcanvasRight" aria-labelledby="offcanvasRightLabel">
  <div className="offcanvas-header">
    <h5 id="offcanvasRightLabel">Login</h5>
    <button type="button" className="btn-close text-reset" data-bs-dismiss="offcanvas" aria-label="Close"></button>
  </div>
  <div className="offcanvas-body">
    
    <form>
  <div className="mb-3">
    <label htmlFor="exampleInputEmail1" className="form-label">Email address</label>
    <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp"/>
    <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
  </div>
  <div className="mb-3">
    <label htmlFor="exampleInputPassword1" className="form-label">Password</label>
    <input type="password" className="form-control" id="exampleInputPassword1"/>
  </div>
  <div className="mb-3 form-check">
    <input type="checkbox" className="form-check-input" id="exampleCheck1"/>
    <label className="form-check-label" htmlFor="exampleCheck1">Check me out</label>
  </div>
  <button type="submit" className="btn btn-primary">Submit</button>
</form>
 </div>
</div>

{/* search offcanvas */}

<div className="offcanvas offcanvas-top" tabIndex={-1} id="offcanvasTop" aria-labelledby="offcanvasTopLabel">
  <div className="offcanvas-header">
    <input type="text" className='w-100'/>
    <button type="button" className="btn-close text-reset" data-bs-dismiss="offcanvas" aria-label="Close"></button>
  </div>
<div className="offcanvas-body">
    
</div>
</div>


{/* cart offcanvas */}

<div className="offcanvas offcanvas-end" tabIndex={-1} id="offcanvasRightcart" aria-labelledby="offcanvasRightLabel">
  <div className="offcanvas-header">
    <h5 id="offcanvasRightLabel">Cart Items</h5>
    <button type="button" className="btn-close text-reset" data-bs-dismiss="offcanvas" aria-label="Close"></button>
  </div>
  <div className="offcanvas-body">
    
    <div className="table table-primary text-center align-items-center"> 
      <thead>
        <tr>
          <th>Image</th>
          <th>Name</th>
          <th>Price</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
       { 
        all_product.length === 0
        ? 
          <tr>
            <td className='text-danger' colSpan={5} >No Products Funds!</td>
          </tr>
          :
          all_product.filter(a => a.cataegories === "shop").map((value, index) => (
          <tr>
            <td><img src={value.img} alt="" height={50} /></td>
            <td>{value.name}</td>
            <td>{value.price} </td>
            <td><button className='btn btn-danger'>Remove</button></td>
          </tr>
        ))
        } 
      </tbody>
    </div>
   
 </div>
</div>

    </>
  )
}

export default Nevbar