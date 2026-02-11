import React, { useState } from 'react'
import axios from 'axios';
import { useEffect } from 'react';
import Category from './Category';
import Product from './Product';
// import Header from './Header';

const Shop = () => {

    const [catdata, setcatdata] = useState([])

    function callAlldata() {
        axios.get('https://dummyjson.com/products/categories')
            .then(function (response) {
                // handle success
                console.log(response);
                setcatdata(response?.data)
            })
            .catch(function (error) {
                // handle error
                console.log(error);
            })
            .finally(function () {
                // always executed
            });
    }

    useEffect(() => {
        callAlldata()
    }, [])

    return (
        <div className='container-fluid'>
            {/* <Header/> */}
            <div className="row w-100">
                <div className="d-none d-lg-flex col-lg-3">
                    <Category catdata={catdata} />
                </div>  

                <div className="col-lg-9">
                    <Product />
                </div>
            </div>
        </div>
    )
}

export default Shop