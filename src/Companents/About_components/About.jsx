import React, { useState } from "react";
import Nav from "react-bootstrap/Nav";
import { blog_imgs } from "../../assets/asset";
import About2 from "./About2";

function MyAbout() {
  const [activeKey, setActiveKey] = useState("about");

  return (
    <>
    <div className=""id="about">
        <h1>Discover the Art of Dressing Where <br />Every Stitch Tells a Story and Every <br />Outfit Paints a Picture</h1>
    </div>
      <Nav variant="pills" activeKey={activeKey} onSelect={(selectedKey) => setActiveKey(selectedKey)} className="justify-content-center mt-4 " id="nav_tabs">
        <Nav.Item>
          <Nav.Link eventKey="about">About Mixtas</Nav.Link>
        </Nav.Item>
        <Nav.Item>
          <Nav.Link eventKey="story">Our Story</Nav.Link>
        </Nav.Item>
        <Nav.Item>
          <Nav.Link eventKey="mission">Our Mission</Nav.Link>
        </Nav.Item>

        <Nav.Item>
          <Nav.Link eventKey="connect">Connect With Us</Nav.Link>
        </Nav.Item>
      </Nav>
    <hr className="mt-2 "/>

     
      <div className="container">
        <div className="row">
          <div className="col">
            {activeKey === "about" && (
             <>
             
            <div className="container">
            <div className="row my-lg-5 ">
              <div className="col-lg-6 col-12">
                <img src={blog_imgs.BlogContent_img1} className="img-fluid my-5"/>
              </div>
            <div className="col-md-6 col-12">
                <div className="my-lg-5 my-3 p-lg-3">
                <p className="text-dark text-center display-5">Unveiling Your Unique <br/>Fashion Journey</p>
                <p className="text-secondary fs-5 my-2">Welcome to Mixtas Store, where fashion meets individuality, and style is more than just clothing - it's a statement. Our passion for fashion drives us to curate a collection that celebrates diversity, embraces trends, and empowers you to express yourself through clothing.</p>
            </div>
            </div>
            </div>
            </div>
              <About2 />
             </>
            )}

            {activeKey === "story" && (
           <>
           <div className="container">
            <div className="row">
              <div className="col">
          <p className="text-secondary my-4">Founded [Year], [Your Store Name] emerged from a passion for clothing and a commitment to providing a curated collection that transcends mere fashion trends. Our journey began with the belief that clothing is not just about covering the body; it's a canvas for self-expression, an art form that reflects individuality.</p>
                
          <p className="text-secondary my-4">What sets us apart is our dedication to offering more than just garments - we curate experiences. From the luxurious touch of premium fabrics to the meticulous craftsmanship of each design, every piece at [Your Store Name] is a testament to our commitment to quality and style. Our curated selection embraces the essence of contemporary trends while celebrating the enduring charm of timeless classics.</p>
                
          <p className="text-secondary my-4">At [Your Store Name], we understand that fashion is more than a fleeting moment; it's an ongoing narrative. Our collections are thoughtfully curated to tell stories that resonate with diverse tastes, preferences, and lifestyles. We believe in empowering our customers to embrace their unique identities through the choices they make in our store.</p>
                  
          <p className="text-secondary my-4">Beyond the racks of clothing, [Your Store Name] is a community - a gathering place for fashion enthusiasts to connect, explore, and celebrate the art of dressing well. Our team is passionate about assisting you in creating looks that speak volumes and stand the test of time.</p>
                  
          <p className="text-secondary my-4">As we continue to evolve, our commitment remains unwavering - to inspire confidence, foster self-expression, and redefine the way you experience fashion. Thank you for being a part of our story, and we look forward to helping you script your own fashion narrative at [Your Store Name].”</p>
                  
          <p className="text-secondary my-4">Feel free to customize the details to align with your store's unique history and vision.</p>   
          </div>
          </div>
          </div>
          <About2 /> 
           </>

        
            )}

            {activeKey === "mission" && (
             <>
             
             <div className="container ">
              <div className="row">
                <div className="col">
                  <p>At [Your Store Name], we are driven by a singular mission: to empower individuals through the art of fashion. We believe that clothing is not just a means of covering the body but a powerful tool for self-expression, confidence, and individuality.</p>
                  <div className="my-3">
                  <ol>
                    
                    <li className="my-4"><strong >Curate Exceptional Style: </strong>  We are committed to curating a diverse and exceptional collection of clothing that transcends the boundaries of fashion. Our mission is to offer a carefully selected range of garments that reflect the latest trends, timeless classics, and unique pieces that resonate with our customers.</li>
                    <li className="my-4"><strong >Quality Craftsmanship: </strong>   We prioritize quality craftsmanship in every stitch and detail. Our dedication to superior craftsmanship ensures that each garment is not just a piece of clothing but a work of art, designed to stand the test of time.</li>
                    <li className="my-4"><strong >Celebrate Diversity: </strong> Fashion is a universal language, and we celebrate the diversity of styles and tastes. Our mission is to provide a space where individuals from all walks of life can find clothing that aligns with their unique identity and personal expression.</li>
                    <li className="my-4"><strong >Customer Empowerment: </strong>  We strive to empower our customers to embrace their individuality with confidence. Our team is committed to providing personalized assistance, style advice, and a seamless shopping experience that goes beyond transactions to create lasting connections.</li>
                    <li className="my-4"><strong >Sustainable Choices: </strong> As stewards of the environment, we are dedicated to making sustainable choices in our business practices. We actively seek eco-friendly materials, ethical manufacturing processes, and sustainable packaging options to contribute to a more conscious and responsible fashion industry.</li>
                    <li className="my-4"><strong >Community Engagement:</strong>  [Your Store Name] is more than just a place to shop; it’s a community. Our mission extends beyond fashion to create a space where like-minded individuals can connect, share inspiration, and foster a sense of belonging.</li>
                    <li className="my-4"><strong >Innovation and Adaptability: </strong> In a dynamic and ever-changing fashion landscape, we embrace innovation and adaptability. Our mission is to stay ahead of the curve, offering the latest trends and technological advancements that enhance the overall shopping experience.</li>
                  
                  </ol>

                  <p className="my-3">At [Your Store Name], our mission is not just about selling clothes; it’s about fostering a culture of confidence, creativity, and self-expression. Join us on this journey as we continue to redefine the way you experience fashion.”</p>
                  <p className="my-3">Feel free to modify the mission statement to align with the specific values and goals of your clothing store.</p>
                  </div>
                </div>
              </div>
             </div>
             <About2 />
             </>
            )}

            {activeKey === "connect" && (
              <>
              <div className="container">
                <div className="row">
                  <div className="col">
                   <div className="fs-1">
                    <b>Afflilate Program</b>
                   </div>
                   <ul>
                    <li className="my-2 text-secondary">Build your own online sporting goods store!</li>
                    <li className="my-2 text-secondary">If you have a web site, you can make money selling sporting goods products. It’s easy and it’s free to join.</li>
                    <li className="my-2 text-secondary"><b>Click here to join</b> now and earn commissions of up to 6%</li>
                   </ul>
                  </div>
                </div>
              </div>
              <About2 />
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default MyAbout;