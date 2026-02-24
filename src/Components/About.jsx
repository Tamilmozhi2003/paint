import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';
import image16 from "../assets/images/about1.jpg";
import image17 from "../assets/images/about2.jpg";
function About() {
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

    <section>

   <div class="container py-5">
  <div class="row align-items-center">

    <div class="col-md-6">
      <img src={image16}
           class="img-fluid rounded shadow"
           alt="Paint Shop"/>
    </div>

   
    <div class="col-md-6">
      <h2 class="fw-bold text-warning">Premium Paint Solutions</h2>

      <p class="text-muted">
        Discover high-quality paints designed to bring life and color to your
        home and workspace. Our paint collections offer vibrant shades,
        long-lasting protection, and smooth finishes for every surface.
      </p>
      <p  class="text-muted">
Our experienced team is passionate about colors and design. We work closely
with customers to recommend the best paint solutions that match their style,
budget, and project needs.
</p>

      <ul class="list-unstyled">
        <li class="mb-2">🎨 Interior Wall Paint</li>
        <li class="mb-2">🏠 Exterior Weather Protection</li>
        <li class="mb-2">🧱 Texture & Decorative Finishes</li>
        <li class="mb-2">🪵 Wood & Metal Paint</li>
      </ul>

      <Link to="/products" class="btn btn-warning fw-bold mt-3">
        Explore Paints
      </Link>
    </div>

   </div>
    </div>
</section>
<section>
<h2 class="fw-bold text-warning mb-3"> Quality paint</h2>
<div id="quality" class="category">
<div class="row g-4">

<div class="col-md-3">
<div class="card product-card shadow-sm bg-info-subtle text-center p-4">
<h6 class="fw-bold">Premium Wall Paint</h6>
<p class="small text-muted">Smooth finish interior paint that gives walls  look with long-lasting durability.</p>
</div>
</div>

<div class="col-md-3">
<div class="card product-card shadow-sm  bg-info-subtle text-center p-4">
<h6 class="fw-bold">Exterior Shield Paint</h6>
<p class="small text-muted">Strong exterior coating that protects buildings from rain, sunlight, and weather damage.</p>
</div>
</div>

<div class="col-md-3">
<div class="card product-card shadow-sm bg-info-subtle text-center p-4">
<h6 class="fw-bold">Luxury Emulsion</h6>
<p class="small text-muted">Premium quality emulsion paint with vibrant colors and excellent wall coverage.</p>
</div>
</div>

<div class="col-md-3">
<div class="card product-card shadow-sm bg-info-subtle text-center p-4">
<h6 class="fw-bold">Silk Finish Paint</h6>
<p class="small text-muted">Advanced silky smooth paint finish that enhances interior beauty and style.</p>
</div>
</div>

</div>
</div>
</section>

<div class="container py-5">

<h2 class="text-center text-warning fw-bold mb-5">Painting Tips</h2>

<div class="row g-4">

<div class="col-md-6">
  <div class="card shadow p-4 bg-warning-subtle">
   
    <h5>Choose the Right Color</h5>
    <p>Select colors that match your furniture and lighting.</p>
  </div>
</div>

<div class="col-md-6">
<div class="card shadow p-4 bg-warning-subtle">
<h5>Prepare the Wall</h5>
<p>Clean and smooth the wall before applying paint.</p>
</div>
</div>

<div class="col-md-6">
<div class="card shadow p-4 bg-warning-subtle">
<h5>Use Primer</h5>
<p>Primer helps paint stick better and improves durability.</p>
</div>
</div>

<div class="col-md-6">
<div class="card shadow p-4 bg-warning-subtle">
<h5>Use Quality Brushes</h5>
<p>Good brushes and rollers give a smooth finish.</p>
</div>
</div>

</div>

</div>
<div class="container py-5">
  <div class="row align-items-center">

  
    <div class="col-md-6">
      <h2 class="fw-bold text-warning">Premium Paint Collection</h2>

      <p class="text-muted">
        Transform your walls with our premium quality paints designed
        for durability, vibrant colors, and smooth finishes.
        Our paints provide long-lasting protection and beauty
        for homes and commercial spaces.
      </p>

      <p class="text-muted">
        Choose from a wide range of interior, exterior, and decorative
        paints that bring creativity and elegance to your walls.
      </p>
<p>
With a strong focus on quality and customer satisfaction, we help customers
choose the perfect colors and finishes that transform their spaces into
vibrant and stylish environments.
</p>

<h4 class="fw-bold mt-4"> We Offer</h4>

<ul>
<p>Premium Interior and Exterior Paints</p>
<p>Decorative Wall Texture Designs</p>
<p>Weather Resistant Protective Coatings</p>
<p>Eco-Friendly and Low Odor Paint Options</p>
</ul>


     
    </div>
    <div class="col-md-6">
      <img src={image17}
           class="img-fluid rounded shadow"
           alt="Paint Shop"/>
    </div>

  </div>
</div>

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
<div class=" col-md-3 mb-4">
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

export default About;