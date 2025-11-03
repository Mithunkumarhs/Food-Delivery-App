import React, { useContext, useState } from 'react';
import './Menubar.css'
import {assets} from '../../assets/assets';
import { Link } from 'react-router-dom';
import { StoreContext } from '../../context/StoreContext';

const Menubar = () => {
  const [active, setActive] = useState("home");
  const {quantity} = useContext(StoreContext);
  const uniqueItemsInCart = Object.values(quantity).filter(qty => qty > 0).length;
 
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
  <div className="container">
    <Link to={"/"}><img src={assets.logo} alt="" className='mx-4' height={45} width={45} /></Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <Link className={active === 'home' ? "nav-link fw-bold active" : "nav-link"} to="/" onClick={() => setActive('home')}>Home</Link>
        </li>
        <li className="nav-item">
          <Link className={active === 'explore' ? "nav-link fw-bold active" : "nav-link"} to="/explore" onClick={() => setActive('explore')}>Explore</Link>
        </li>
        <li className="nav-item">
          <Link className={active === 'contact' ? "nav-link fw-bold active" : "nav-link"} to="/contact" onClick={() => setActive('contact')}>Contact-Us</Link>
        </li>
      </ul>
        
      <div className="d-flex flex-column flex-lg-row align-items-start align-items-lg-center gap-2">
       <button className='btn btn-outline-primary btn-sm '>login</button>
      <button className='btn btn-btn-outline-success btn-sm'>Register</button>
 
      <Link to={"/cart"}>
      <div className='position-relative'>
        <img src={assets.cart} alt="" height={28} width={28} className='position-relative' />
        <span className='position-absolute top-start-100 translate-middle badge rounded-pill bg-warning'>{uniqueItemsInCart}</span>
      </div>
      </Link>
      </div>
    </div>
  </div>
</nav>
  )
}

export default Menubar;