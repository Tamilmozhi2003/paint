import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';

function Contact() {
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
    
<div class="container py-5">

<div class="text-center mb-5">
<h2 class="fw-bold text-warning">Contact Our Paint Experts</h2>
<p class="text-muted">We are here to help you choose the perfect colors for your space.</p>
</div>

<div class="row g-4">


<div class="col-md-5">
<div class="card shadow border-0 p-4 bg-light h-100">

<h5 class="fw-bold mb-3">📍 Visit Our Store</h5>
<p class="text-muted">
Paint Shop Street,
RS Puram,
Coimbatore, Tamil Nadu
</p>

<h5 class="fw-bold mt-4 mb-3">📞 Phone</h5>
<p class="text-muted">+91 98765 43210</p>

<h5 class="fw-bold mt-4 mb-3">📧 Email</h5>
<p class="text-muted">paintshop@email.com</p>

<h5 class="fw-bold mt-4 mb-3">🕒 Store Hours</h5>
<p class="text-muted">
Monday – Saturday : 9:00 AM – 8:00 PM
Sunday : 10:00 AM – 5:00 PM
</p>

</div>
</div>


<div class="col-md-7">
<div class="ratio ratio-16x9 shadow-sm rounded">

<iframe
  src="https://www.google.com/maps?q=Coimbatore,Tamil Nadu&output=embed"
  width="100%"
  height="450"
  style={{ border: 0 }}
  allowFullScreen
  loading="lazy"
  title="Coimbatore Map"
></iframe>

</div>
</div>

</div>

</div>
<div class="container py-5">

  <div class="row g-4">

  
    <div class="col-md-6">
      <div class="card shadow border-0 p-4 bg-light h-100">
        <h4 class="fw-bold mb-4 text-warning">Send Us a Message</h4>

        <form>
          <div class="mb-3">
            <input type="text" class="form-control" placeholder="Your Name"/>
          </div>

          <div class="mb-3">
            <input type="email" class="form-control" placeholder="Your Email"/>
          </div>

          <div class="mb-3">
            <input type="text" class="form-control" placeholder="Phone Number"/>
          </div>

          <div class="mb-3">
            <textarea class="form-control" rows="4" placeholder="Your Message"></textarea>
          </div>

          <button class="btn btn-warning w-100 fw-bold">
            Send Message
          </button>
        </form>
      </div>
    </div>

    
    <div class="col-md-6">
      <div class="card shadow border-0 p-4 h-100">

        <h4 class="fw-bold text-warning mb-4">Why Choose Our Paint Shop?</h4>

        <div class="mb-3">
          <h6 class="fw-bold">🎨 Premium Quality Paints</h6>
          <p class="text-muted small">
            We offer high-quality interior and exterior paints that provide long-lasting color and protection.
          </p>
        </div>

        <div class="mb-3">
          <h6 class="fw-bold">🏠 Perfect Color Guidance</h6>
          <p class="text-muted small">
            Our experts help you choose the perfect shades that match your home style and lighting.
          </p>
        </div>

        <div class="mb-3">
          <h6 class="fw-bold">💧 Durable & Weather Resistant</h6>
          <p class="text-muted small">
            Our paints are designed to resist moisture, sunlight, and harsh weather conditions.
          </p>
        </div>

        <div class="mb-3">
          <h6 class="fw-bold">⚡ Fast & Reliable Service</h6>
          <p class="text-muted small">
            We ensure quick delivery and professional support for all your painting needs.
          </p>
        </div>

      </div>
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

export default Contact;