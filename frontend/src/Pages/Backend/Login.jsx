import React from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'

function Login() {
    const { register, handleSubmit } = useForm()
    let navigation=useNavigate()
    let onSubmit = async (data) => {
        try {
            let res=await fetch('http://localhost:3000/api/auth/login',{
        method:'POST',
        headers:{ 'Content-Type':'application/json' },
        body:JSON.stringify(data)
      })
      let resJson=await res.json()  
      if(res.ok)
      {
        localStorage.setItem('token',resJson.token)
        navigation('/admin/dashboard')
      }
        } catch (error) {
            console.log("Invalid Pass")
        }
    }
    return (
        <>
            <div className="container">
                <div className="row">
                    <div className="col-lg-5 mx-auto">
                        <div className="shadow p-3">
                            <form onSubmit={handleSubmit(onSubmit)}>
                                <div className="mb-3">
                                    <label htmlFor="exampleInputEmail1" className="form-label">User Name </label>
                                    <input type="text" {...register("username")} className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />

                                </div>
                                <div className="mb-3">
                                    <label htmlFor="exampleInputPassword1" className="form-label">Password</label>
                                    <input type="password" {...register("password")} className="form-control" id="exampleInputPassword1" />
                                </div>

                                <button type="submit" className="btn btn-primary">Submit</button>
                            </form>

                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Login