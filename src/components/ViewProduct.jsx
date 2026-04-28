import React, { useEffect, useState } from 'react'
import Navbar from './Navbar'
import axios from 'axios'

const ViewProduct = () => {
    const [productsData, changeProductsData] = new useState([])

const fetchDataFromAPI=()=>{
    axios.get("https://fakestoreapi.com/products").then(
        (response)=>{
            changeProductsData(response.data)
        }
    ).catch()
}

useEffect( ()=>{fetchDataFromAPI()},[])

    return (
        <div>
            <Navbar />
            <div className="container">
                <div className="row g-3">
                    {
                    productsData.map(
                        (value, index) => {
                            return (
                                <div className="col col-12 col-sm-6 col-md-4 col-lg-3 col-xl-3 col-xxl-3">
                                    <div class="card">
                                        <img height="300" src={value.image} class="card-img-top" alt="..." />
                                        <div class="card-body">
                                            
                                            <h5 class="card-title">{value.title}</h5>
                                            <h5 class="card-title">${value.price}</h5>
                                            <h6 class="card-text">Product ID={value.id}</h6>
                                         
                                           
                                        </div>
                                    </div>
                                </div>
                            )

                        }
                    )
                    }
                </div>
            </div>
        </div>
    )
}

export default ViewProduct