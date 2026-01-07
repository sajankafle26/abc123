import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';

function Header() {
    let [data, setData]=useState([])
    useEffect(()=>{
        axios.get('http://localhost:3000/api/categories').then(res => {setData(res.data);});
    })
  return (
    <>
    <header className='py-2'>
        <div className="container">
            <div className="row">
                <div className="col-lg-3">
                    <img className='w-100' src="https://www.onlinekhabar.com/wp-content/themes/onlinekhabar-2021/img/main-logo-new.svg" alt="" />
                </div>
                <div className="col-lg-7 offset-lg-2">
                    <img className='w-100' src="https://www.onlinekhabar.com/wp-content/uploads/2025/11/750x85_OK_desktopearpanel-ezgif.com-video-to-gif-converter.gif" alt="" />
                </div>
            </div>
        </div>
    </header>


   <nav className="navbar navbar-expand-lg bg-dark navbar-dark">
  <div className="container">
     
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon" />
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <Link className="nav-link active" aria-current="page" to="/">Home</Link>
        </li>
        {data.map((a)=>(
            <li className="nav-item" key={a.id}>
          <Link className="nav-link" to={`/category/${a.name}`}>{a.name}</Link>
        </li>
        ))}
        
        
      </ul>
      <form className="d-flex" role="search">
        <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
        <button className="btn btn-outline-success" type="submit">Search</button>
      </form>
    </div>
  </div>
</nav>

    </>
  )
}

export default Header