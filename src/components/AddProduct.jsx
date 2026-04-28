import React, { useState } from 'react'
import Navbar from './Navbar'

const AddProduct = () => {
  const[input,changeInput]=new useState(
    {pcode:"",pname:"",price:"",desc:""}
  )
  const inputHandler=(event)=>{
changeInput({...input,[event.target.name]:event.target.value})
  }
  const readLines=()=>{
    console.log(input)
  }
  return (
  <div>
    <Navbar />
    <div className="container">
      <div className="row g-3">
        <div className="col col-12 col-sm-6 col-md-6 col-xl-6 col-xxl-6">
          <label htmlFor="" className="form-label">Product Code</label>
          <input type="text" className="form-control" name='pcode' value={input.pcode} onChange={inputHandler}/>
        </div>
        <div className="col col-12 col-sm-6 col-md-6 col-xl-6 col-xxl-6 ">
          <label htmlFor="" className="form-label">Product Name</label>
          <input type="text" className="form-control" name='pname' value={input.pname} onChange={inputHandler} />
        </div>
        <div className="col col-12 col-sm-6 col-md-6 col-xl-6 col-xxl-6">
          <label htmlFor="" className="form-label">Price</label>
          <input type="text" className="form-control" name='price' value={input.price} onChange={inputHandler} />
        </div>
        <div className="col col-12 col-sm-6 col-md-6 col-xl-6 col-xxl-6">
          <label htmlFor="" className="form-label">Description</label>
          <input type="text" className="form-control" name='desc' value={input.desc} onChange={inputHandler} />
        </div>
        <div className="col col-12 col-sm-6 col-md-6 col-xl-6 col-xxl-6">
          <button className="btn btn-success" onClick={readLines}>Submit</button>
        </div>
      </div>
    </div>
    </div>
  )
}

export default AddProduct