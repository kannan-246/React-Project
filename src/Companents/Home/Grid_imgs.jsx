import React from "react";
import { grid_imgs } from "../../assets/asset";

const MyGrid = () => {
  return (
    <div className="container mt-4">
      <div className="row g-3">
      
        <div className="col-lg-8 d-flex flex-column">
        
          <div className="mb-3">
            <img src={grid_imgs.grid1} className="img-fluid w-100 rounded" alt="grid1" />
          </div>

         
          <div className="row g-3">
            
            <div className="col-md-6">
              <img src={grid_imgs.grid2} className="img-fluid w-100 rounded" alt="grid3" />
            </div>

          
            <div className="col-md-6 d-flex align-items-center justify-content-center bg-dark text-light rounded">
              <div className="text-center p-4">
                <h5 className="fw-bold">Timeless Classics</h5>
                <h3 className="fw-bold">A Collection of Wardrobe Essentials</h3>
                <button className="btn btn-dark mt-3 px-4">Shop Now</button>
              </div>
            </div>
          </div>
        </div>

       
        <div className="col-lg-4">
          <img src={grid_imgs.grid3} className="img-fluid w-100 h-100 rounded" alt="grid2" />
        </div>
      </div>
    </div>
  );
};

export default MyGrid;
