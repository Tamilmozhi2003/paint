import React,{useEffect} from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';
import Aos from 'aos';
import 'Aos/dist/aos.css';
import image4 from "../assets/images/p1.jpg";
import image5 from "../assets/images/p2.jpg";
import image6 from "../assets/images/p3.jpg";
import image7 from "../assets/images/p4.jpg";
import image8 from "../assets/images/p5.jpg";
import image9 from "../assets/images/p6.jpg";
import image10 from "../assets/images/p7.jpg";
import image11 from "../assets/images/p8.jpg";
import image12 from "../assets/images/p9.jpg";
import image13 from "../assets/images/p10.jpg";
import image14 from "../assets/images/p11.jpg";
import image15 from "../assets/images/p12.jpg";
function product() {
useEffect(() => {
    Aos.init({
      duration: 800,
      once: true,
    });
  }, []);
  return (
    <>
      
      <nav
        className="navbar navbar-expand-lg px-4 shadow-sm"
        style={{ backgroundColor:'hsl(195, 65%, 68%)' }}
      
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

      <div className="container py-5">
  <h3 className="text-center fw-bold text-primary mb-4">
    🎨 Paint Shop Products
  </h3>

  <div className="row justify-content-center g-4">

    {/* Product 1 */}
    <div className="col-6 col-md-3">
      <div className="card h-100 border-0 shadow-sm text-center p-3">
        <img src={image4} className="img-fluid rounded mb-2" alt="Wall Paint" />
        <h6 className="fw-bold">Wall Paint</h6>
        <p className="small text-muted">
          High-quality interior wall paint for smooth and vibrant finish.
        </p>
      </div>
    </div>

    {/* Product 2 */}
    <div className="col-6 col-md-3">
      <div className="card h-100 border-0 shadow-sm text-center p-3">
        <img src={image5} className="img-fluid rounded mb-2" alt="Exterior Paint" />
        <h6 className="fw-bold">Exterior Paint</h6>
        <p className="small text-muted">
          Durable exterior paint that protects walls from weather damage.
        </p>
      </div>
    </div>

    {/* Product 3 */}
    <div className="col-6 col-md-3">
      <div className="card h-100 border-0 shadow-sm text-center p-3">
        <img src={image6} className="img-fluid rounded mb-2" alt="Primer Paint" />
        <h6 className="fw-bold">Primer Paint</h6>
        <p className="small text-muted">
          Premium primer for better paint adhesion and long-lasting finish.
        </p>
      </div>
    </div>

    {/* Product 4 */}
    <div className="col-6 col-md-3">
      <div className="card h-100 border-0 shadow-sm text-center p-3">
        <img src={image7} className="img-fluid rounded mb-2" alt="Enamel Paint" />
        <h6 className="fw-bold">Enamel Paint</h6>
        <p className="small text-muted">
          Glossy enamel paint perfect for doors, windows, and furniture.
        </p>
      </div>
    </div>

  </div>

  {/* Second Row */}
  <div className="row justify-content-center g-4 mt-2">

    <div className="col-6 col-md-3">
      <div className="card h-100 border-0 shadow-sm text-center p-3">
        <img src={image8} className="img-fluid rounded mb-2" alt="Paint Brush Set" />
        <h6 className="fw-bold">Paint Brush Set</h6>
        <p className="small text-muted">
          Professional paint brushes for smooth and precise painting.
        </p>
      </div>
    </div>

    <div className="col-6 col-md-3">
      <div className="card h-100 border-0 shadow-sm text-center p-3">
        <img src={image9} className="img-fluid rounded mb-2" alt="Paint Roller" />
        <h6 className="fw-bold">Paint Roller</h6>
        <p className="small text-muted">
          Easy-to-use roller for fast and even wall painting.
        </p>
      </div>
    </div>

    <div className="col-6 col-md-3">
      <div className="card h-100 border-0 shadow-sm text-center p-3">
        <img src={image10} className="img-fluid rounded mb-2" alt="Wall Putty" />
        <h6 className="fw-bold">Wall Putty</h6>
        <p className="small text-muted">
          Smooth wall putty for perfect wall preparation before painting.
        </p>
      </div>
    </div>

    <div className="col-6 col-md-3">
      <div className="card h-100 border-0 shadow-sm text-center p-3">
        <img src={image11} className="img-fluid rounded mb-2" alt="Spray Paint" />
        <h6 className="fw-bold">Spray Paint</h6>
        <p className="small text-muted">
          Quick-dry spray paint ideal for metal, wood, and DIY projects.
        </p>
      </div>
    </div>

  </div>

</div>
<div className="row justify-content-center g-4 mt-2">
     <div id="arrival" className="category d-none">
  <div className="row g-4">

    <div className="col-6 md-3">
      <div className="card product-card shadow-sm text-center p-3">
        <img src={image12} className="img-fluid rounded" alt="Eco Friendly Paint" />
        <h6 className="mt-2 fw-bold">Eco Friendly Paint</h6>
        <p className="small text-muted">Low odor environmentally safe paint.</p>
      </div>
    </div>

    <div className="col-6 md-3">
      <div className="card product-card shadow-sm text-center p-3">
        <img src={image13} className="img-fluid rounded" alt="Metal Guard Paint" />
        <h6 className="mt-2 fw-bold">Metal Guard Paint</h6>
        <p className="small text-muted">Protective coating for metal surfaces.</p>
      </div>
    </div>

    <div className="col-md-3">
      <div className="card product-card shadow-sm text-center p-3">
        <img src={image14} className="img-fluid rounded" alt="Texture Wall Paint" />
        <h6 className="mt-2 fw-bold">Texture Wall Paint</h6>
        <p className="small text-muted">Modern textured wall designs.</p>
      </div>
    </div>

    <div className="col-md-3">
      <div className="card product-card shadow-sm text-center p-3">
        <img src={image15} className="img-fluid rounded" alt="Quick Dry Paint" />
        <h6 className="mt-2 fw-bold">Quick Dry Paint</h6>
        <p className="small text-muted">Fast drying premium paint finish.</p>
      </div>
    </div>

  </div>
</div>
</div>

<div className="container py-5">

  <h3 className="text-center fw-bold text-warning mb-3">
    ✨New Arrivals
  </h3>

  

  <div className="row g-4">

    {/* Item 1 */}
    <div className="col-6 col-md-3">
      <div className="card border-0 shadow-sm text-center p-3">
        <img src={image12} className="img-fluid rounded" alt="Eco Friendly Paint" />
        <h6 className="mt-2 fw-bold">Eco Friendly Paint</h6>
        <p className="small text-muted">Low odor environmentally safe paint.</p>
      </div>
    </div>

    {/* Item 2 */}
    <div className="col-6 col-md-3">
      <div className="card border-0 shadow-sm text-center p-3">
       <img src={image13} className="img-fluid rounded m" alt="Metal Guard Paint" />
        <h6 className="mt-2 fw-bold">Metal Guard Paint</h6>
        <p className="small text-muted">Protective coating for metal surfaces.</p>
      </div>
    </div>

    {/* Item 3 */}
    <div className="col-6 col-md-3">
      <div className="card border-0 shadow-sm text-center p-3">
         <img src={image14} className="img-fluid rounded" alt="Texture Wall Paint" />
        <h6 className="mt-2 fw-bold">Texture Wall Paint</h6>
        <p className="small text-muted">Modern textured wall designs.</p>
      </div>
    </div>

    {/* Item 4 */}
    <div className="col-6 col-md-3">
      <div className="card border-0 shadow-sm text-center p-3">
         <img src={image15} className="img-fluid rounded" alt="Quick Dry Paint" />
        <h6 className="mt-2 fw-bold">Quick Dry Paint</h6>
        <p className="small text-muted">Fast drying premium paint finish.</p>
       
      </div>
    </div>

  </div>

</div>

<div class="container py-5">

<h2 class="text-center fw-bold mb-4">🏠 Room Color Preview</h2>

<div class="row justify-content-center">

<div class="col-md-4 text-center">

<div id="room"
class="border rounded shadow"
style={{ height: "200px", backgroundColor: "#ffffff", transition: "0.3s" }}>
<h4 class="pt-5">Wall Preview</h4>
<p>Choose a color below</p>



<div class="text-center mt-4">

<button class="btn btn-danger m-2"
onclick="changeColor('#ff4d4d')">
Red
</button>

<button class="btn btn-primary m-2"
onclick="changeColor('#4da6ff')">
Blue
</button>

<button class="btn btn-success m-2"
onclick="changeColor('#66cc66')">
Green
</button>

<button class="btn btn-warning m-2"
onclick="changeColor('#ffcc66')">
Yellow
</button>

<button class="btn btn-dark m-2"
onclick="changeColor('#cccccc')">
Grey
</button>

</div>

</div>

</div>

</div>

</div>
   <div class="container py-5">
<h2 class="text-center fw-bold mb-5">Our Painting Services</h2>

<div class="row g-4 text-center">

<div class="col-md-4">

  <div class="card shadow p-4 bg-success-subtle">
<h5>🏠 Home Painting</h5>
<p>Professional painting services for houses.</p>
</div>
</div>

<div class="col-md-4">
<div class="card shadow p-4  bg-success-subtle">
<h5>🏢 Commercial Painting</h5>
<p>Painting services for offices, shops, and buildings.</p>
</div>
</div>

<div class="col-md-4">
<div class="card shadow p-4  bg-success-subtle">
<h5>🧱 Wall Texture Design</h5>
<p>Modern texture wall finishes for stylish interiors.</p>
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

export default product;