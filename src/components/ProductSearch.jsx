import React from 'react'
import Navbar from './Navbar'

const ProductSearch = () => {
    return (
        <div>
            <Navbar />
            <div className="container">
                <div className="row g-3">
                    <div className="col col-12 col-sm-12">
                        <label htmlFor="" className="form-label">Product Code</label>
                        <input type="text" className="form-control" />
                    </div>
                    <div className="col col-12 col-sm-12">
                <button className="btn btn-success">Search product</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProductSearch