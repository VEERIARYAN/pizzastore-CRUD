import { Link } from "react-router-dom";
function Menu(){

    return(
      <>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
  <div className="navbar navbar-expand-lg bg-body-tertiary">
  
    <a className="navbar-brand" href="#">PIZZA MOZZARELLA</a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <Link className="nav-link active" aria-current="page" to="/">Home</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/Pizza_items">Pizza items</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/Services">Services</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/AboutUs">About Us</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/ContactUs">Contact us</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/Addnewitems">Additem</Link>
        </li>
        <li>
        <div class="nav-item">
        <Link to="/login">
                  <button type="button" className="btn btn-warning">Login</button>
        </Link>
        <Link to="/login">
          <button type="button" class="btn btn-warning">Sign-up</button>
        </Link>
        </div>
        </li>
        
      </ul>
    </div>
  </div>
</nav>
      </>
    )
}

  export default Menu;