import React from 'react'
import { Link } from 'react-router-dom'

function BackendLayout({children}) {
  return (
    <>
    <div className="container-fluid p-0">
        <div className="row">
            <div className="col-lg-2">
                <aside className='aside'>
                    <Link to="/adminCategory">Category</Link>
                    <Link to="/adminPost">Post</Link>
                </aside>
            </div>
            <div className='col-lg-10'>
                 {children}
            </div>
        </div>
    </div>
    </>
  )
}

export default BackendLayout