import React from "react";
import { Link } from "react-router-dom";
import "../assets/style/style.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import icon from "../assets/images/icon.jpg";
import image1 from "../assets/images/img1.jpg";
import image2 from "../assets/images/img2.jpg";
import image3 from "../assets/images/img3.jpg";

function Home() {
  return (
    <>
      
      <nav
        className="navbar navbar-expand-lg px-4 shadow-sm"
        style={{ backgroundColor: 'hsl(195, 65%, 68%)' }}
      
      >
        <div className="container-fluid">
          {/* Brand Logo + Text */}
          <Link className="navbar-brand text-black fw-bold d-flex align-items-center" to="/">
            <img
              src={icon}
              alt="logo"
              className="img-fluid me-2"
              loading="eager"
              style={{ width: "45px", height: "45px", borderRadius: "8px" }}
            />
            
     COLOR CRAFT
          </Link>
      
          {/* Toggler */}
          <button
            className="navbar-toggler bg-white mx-2"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
      
          {/* Menu Items */}
          <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
            <ul className="navbar-nav align-items-lg-center">
              <li className="nav-item mx-2">
                <Link to="/" className="nav-link text-black d-flex align-items-center">Home</Link>
              </li>
           <li className="nav-item mx-2">
                <Link to="/Products" className="nav-link text-black d-flex align-items-center">products</Link>
              </li>
              <li className="nav-item mx-2">
                <Link to="/About" className="nav-link text-black d-flex align-items-center">About</Link>
              </li>
              
              
               <li className="nav-item mx-2">
                <Link to="/Contact" className="nav-link text-black d-flex align-items-center">Contact</Link>
              </li>
      
              <li className="nav-item mx-2 px-2">
                <form className="d-flex" role="search">
                  <input
                    className="form-control"
                    type="search"
                    placeholder="Search..."
                    aria-label="Search"
                  />
                 
                </form>
              </li>
      <li className="nav-item mx-2 py-2">
            <a href="tel:+91 9953467892" className="btn btn-success">
            📞 Call Us: +91 8853467892
          </a>
        </li>
      
              
      
              {/* Login Button */}
              <li className="nav-item mx-2">
                <Link
                  to="/login"
                  className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
                >
                  Login
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

<div id="carouselExampleIndicators" className="carousel slide" data-bs-ride="carousel">
  <div class="carousel-indicators">
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
  </div>
  <div class="carousel-inner">
    <div class="carousel-item active">
      <img src={image1} class="d-block w-100" alt="..."/>
    </div>
    <div class="carousel-item">
      <img src={image2} class="d-block w-100" alt="..."/>
    </div>
   
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>
 

<div class="container py-5">

<div class="text-center mb-5">
<h2 class="fw-bold">Top Paint Brands</h2>
<p class="text-muted">We provide trusted and premium paint brands for your projects.</p>
</div>

<div class="row g-4 text-center">

<div class="col-md-3">
<div class="card shadow border-0 p-4">
<h5 class="fw-bold text-danger">Asian Paints</h5>
<p>India's leading paint brand offering high interior and exterior paints.</p>
</div>
</div>

<div class="col-md-3">
<div class="card shadow border-0 p-4">
<h5 class="fw-bold text-primary">Nerolac Paints</h5>
<p>Known for durable coatings and innovative paint technologies.</p>
</div>
</div>

<div class="col-md-3">
<div class="card shadow border-0 p-4">
<h5 class="fw-bold text-warning">Dulux Paints</h5>
<p>Premium paints with smooth finish and beautiful color ranges.</p>
</div>
</div>

<div class="col-md-3">
<div class="card shadow border-0 p-4">
<h5 class="fw-bold text-success">Berger Paints</h5>
<p>Reliable paints with long lasting protection for homes and buildings.</p>
</div>
</div>

</div>

</div>

<div className="container py-5">
      <h2 className="text-center fw-bold mb-5">🎨 Color Gallery</h2>

      <div className="row g-4 text-center">

        <div className="col-md-3">
          <div className="p-5 rounded" style={{ background: "#ff4d4d" }}></div>
          <p className="mt-2 fw-bold">Crimson Red</p>
        </div>

        <div className="col-md-3">
          <div className="p-5 rounded" style={{ background: "#4da6ff" }}></div>
          <p className="mt-2 fw-bold">Ocean Blue</p>
        </div>

        <div className="col-md-3">
          <div className="p-5 rounded" style={{ background: "#66cc66" }}></div>
          <p className="mt-2 fw-bold">Leaf Green</p>
        </div>

        <div className="col-md-3">
          <div className="p-5 rounded" style={{ background: "#ffcc66" }}></div>
          <p className="mt-2 fw-bold">Sunset Yellow</p>
        </div>

      </div>
    </div>
<div class="container py-5">

<div class="text-center mb-5">
<h2 class="fw-bold text-warning">Our Mission & Vision</h2>
<p class="text-muted">Committed to bringing color, quality, and creativity to every space.</p>
</div>

<div class="row g-4">

<div class="col-md-6">
<div class="card shadow border-0 p-4 h-100">
<h4 class="fw-bold text-primary">🎯 Our Mission</h4>
<p>
Our mission is to provide high-quality paints and coating solutions that
enhance the beauty and durability of homes and buildings. We aim to deliver
vibrant colors, reliable products, and excellent customer service that
customers can trust.
</p>
</div>
</div>

<div class="col-md-6">
<div class="card shadow border-0 p-4 h-100">
<h4 class="fw-bold text-success">🌟 Our Vision</h4>
<p>
Our vision is to become a trusted and leading paint supplier known for
innovation, quality, and sustainability. We strive to inspire creativity
and transform living spaces with beautiful and long-lasting colors.
</p>
</div>
</div>

</div>

</div>

 <div className="text-dark">
       <section
          className="text-center text-black d-flex align-items-center justify-content-center"
          style={{
            backgroundImage: `url(${image3})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            height: '90vh',
          }}
        >
         <div class="container py-5">
  <div class="row justify-content-center text-center">
    
    <div class="col-md-6">
      <h1 class="fw-bold text-success">🎨 Premium Paint Collection</h1>
      
      <p class="mb-4 text-white fw-bold">
        Discover our wide range of high-quality paints and colors designed to 
        transform your home, office, and spaces with vibrant shades, long-lasting 
        finish, and superior protection.
      </p>
      <Link to="/Products" class="btn btn-dark px-4 py-2">
        Explore colors
      </Link>
    </div>

  </div>
</div>

</section>
</div>
 <div className="container py-5">
      <h2 className="text-center fw-bold mb-4">🎨 Paint Order Form</h2>

      <div className="row justify-content-center">
        <div className="col-md-6">

          <div className="card shadow p-4">

            <form>

              <div className="mb-3">
                <label className="form-label">Customer Name</label>
                <input type="text" className="form-control" placeholder="Enter your name" />
              </div>

              <div className="mb-3">
                <label className="form-label">Phone Number</label>
                <input type="tel" className="form-control" placeholder="Enter phone number" />
              </div>

              <div className="mb-3">
                <label className="form-label">Paint Type</label>
                <select className="form-select">
                  <option>Select Paint</option>
                  <option>Interior Wall Paint</option>
                  <option>Exterior Wall Paint</option>
                  <option>Wood Paint</option>
                  <option>Metal Paint</option>
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label">Color</label>
                <input type="text" className="form-control" placeholder="Enter color name" />
              </div>

              <div className="mb-3">
                <label className="form-label">Quantity (Liters)</label>
                <input type="number" className="form-control" placeholder="Enter quantity" />
              </div>

              <div className="mb-3">
                <label className="form-label">Delivery Address</label>
                <textarea className="form-control" rows="3" placeholder="Enter address"></textarea>
              </div>

              <Link to="/contact" className="btn btn-warning w-100 fw-bold">
                Place Order
              </Link>

            </form>

          </div>

        </div>
      </div>
    </div>
  <div class="container py-5">

<h2 class="text-center fw-bold mb-5">Customer Reviews</h2>

<div class="row g-4">

<div class="col-md-4 ">
<div class="card shadow p-4  bg-success-subtle">
<p>"Excellent paint quality and beautiful colors!"</p>
<h6 class="fw-bold">⭐ ⭐ ⭐ ⭐ ⭐</h6>
<p>- Ravi Kumar</p>
</div>
</div>

<div class="col-md-4 ">
<div class="card shadow p-4  bg-success-subtle">
<p>"Very professional service and fast delivery."</p>
<h6 class="fw-bold">⭐ ⭐ ⭐ ⭐ ⭐</h6>
<p>- Priya Sharma</p>
</div>
</div>

<div class="col-md-4 ">
<div class="card shadow p-4 bg-success-subtle">
<p>"Affordable price and long lasting paint."</p>
<h6 class="fw-bold">⭐ ⭐ ⭐ ⭐</h6>
<p>- Arjun Patel</p>
</div>
</div>

</div>

</div>


<br></br>

<footer class="bg-primary text-light pt-5 pb-3">
<div class="container">

<div class="row">

<div class="col-md-3 mb-4">
<h4 class="fw-bold text-warning">Color Craft</h4>
<p class="text-white">
Premium quality paints for homes and commercial spaces.
Bring life to your walls with vibrant colors and smooth finishes.
</p>
</div>
<div class="col-md-3 mb-4">
        <h6 class="fw-bold">Quick Links</h6>
        <ul class="list-unstyled small">
    <li><Link to="/" className="text-white text-decoration-none">Home</Link></li>
    <li><Link to="/Products" className="text-white text-decoration-none">Products</Link></li>
    <li><Link to="/About" className="text-white text-decoration-none">About Us</Link></li>
    <li><Link to="/Contact" className="text-white text-decoration-none">Contact</Link></li>
        </ul>
      </div>

<div class="col-md-3 mb-4">
<h5 class="fw-bold">Our Services</h5>
<ul class="list-unstyled">
<li>Interior Wall Painting</li>
<li>Exterior Painting</li>
<li>Texture Wall Design</li>
<li>Color Consultation</li>
<li>Home Renovation Paint</li>
</ul>
</div>

<div class="col-md-3 mb-4">
<h5 class="fw-bold">Contact Us</h5>
<p class="mb-1">📍 Coimbatore, Tamil Nadu</p>
<p class="mb-1">📞 +91 98765 43210</p>
<p class="mb-1">📧 colorcraft@email.com</p>

<div class="mt-3">
<a href="#" class="text-light me-3">Facebook</a>
<a href="#" class="text-light me-3">Instagram</a>
<a href="#" class="text-light">Twitter</a>
</div>
</div>

</div>

<hr class="border-light"></hr>

<div class="text-center">
<p class="mb-0 small">
© 2026 Color Craft Paint Shop. All Rights Reserved.
</p>
</div>

</div>
</footer>


       

     
      
    </>
  );
}

export default Home;