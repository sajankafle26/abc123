import React, { useEffect, useState } from 'react'
import BackendLayout from '../../Layout/BackendLayout'
import axios from 'axios';
import { useForm } from 'react-hook-form';

function Admincategory() {
    let [data, setData] = useState([])
    const { register, handleSubmit } = useForm()
    let onSubmit = async (data) => {
        console.log(data)
        try {
            let res = await fetch('http://localhost:3000/api/categories', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            })
            let resJson = await res.json()

        } catch (error) {
            console.log("Invalid Pass")
        }
    }
    let getCat = () => {
        axios.get('http://localhost:3000/api/categories')
            .then(res => {
                setData(res.data);
            });
    }
    useEffect(() => {
        getCat()
    }, [])
    return (
        <>
            <BackendLayout>
                <section>
                    <div className="row">
                        <div className="col-lg-6">
                            <form onSubmit={handleSubmit(onSubmit)}>
                                <div className="mb-3">
                                    <label htmlFor="exampleInputEmail1" className="form-label">name </label>
                                    <input type="text" {...register("name")} className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />

                                </div>

                                <button type="submit" className="btn btn-primary">Submit</button>
                            </form>
                        </div>
                        <div className="col-lg-6">
                            <table className="table">
                                <thead>
                                    <tr>
                                        <th scope="col">#</th>
                                        <th scope="col">First</th>
                                        <th scope="col">Last</th>
                                        <th scope="col">Handle</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {data.map((a) => (
                                        <tr key={a.id}>
                                            <th scope="row">1</th>
                                            <td>{a.name}</td>
                                            <td>Otto</td>
                                            <td>@mdo</td>
                                        </tr>
                                    ))}



                                </tbody>
                            </table>

                        </div>
                    </div>
                </section>
            </BackendLayout>
        </>
    )
}

export default Admincategory