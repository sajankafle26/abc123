import React, { useEffect, useState } from 'react'
import FrontEndLayout from '../../Layout/FrontEndLayout'
import { useParams } from 'react-router-dom'
import axios from 'axios'

function Category() {
    let {cid}=useParams()
     let [data, setData]=useState([])
    useEffect(()=>{
        axios.get(`http://localhost:3000/api/posts/${cid}`).then(res => {setData(res.data);});
    },[cid])
  return (
     <>
     <FrontEndLayout>
         <section>
            <div className="container py-5">
                <h3>{cid} Post </h3>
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

export default Category