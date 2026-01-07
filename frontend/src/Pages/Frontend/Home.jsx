import React, { useEffect, useState } from 'react'
import FrontEndLayout from '../../Layout/FrontEndLayout'
import axios from 'axios';

function Home() {
     let [data, setData]=useState([])
    useEffect(()=>{
        axios.get('http://localhost:3000/api/posts').then(res => {setData(res.data);});
    })
  return (
     <>
     <FrontEndLayout>
        <section>
            <div className="container py-5">
                <h3>All Post </h3>
                <div className="row">
                    {data.map((a)=>(
                        <div key={a.id} className='col-lg-3 border'>
                            <p className='fw-bold'>{a.title}</p>
                            <p>{a.category}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
     </FrontEndLayout>
     </>
  )
}

export default Home