import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import Pagination from '@mui/material/Pagination'
import Stack from '@mui/material/Stack'

const Product = () => {
  const [catdata, setcatdata] = useState([])
  const [page, setpage] = useState(1)
  const [total, settoal] = useState(0)

  const limit = 10

  useEffect(() => {
    const callAlldata = async () => {
      try {
        const response = await axios.get(
          `https://dummyjson.com/products?limit=${limit}&skip=${(page - 1) * limit}`
        )
        setcatdata(response.data.products)
        settoal(response.data.total)
      } catch (error) {
        console.log(error)
      }
    }

    callAlldata()
  }, [page])

  const totalPages = Math.ceil(total / limit)

  const handlenext = () => {
    if (page < totalPages) setpage(page + 1)
  }

  const handleprevious = () => {
    if (page > 1) setpage(page - 1)
  }

  return (
    <div className="container-fluid">
      <div className="product-area">
        <div className="row w-100">
          <h2 className="my-lg-4 m-4">My - shop</h2>

          {catdata.map((item) => (
            <div className="col-md-4 col-sm-6" key={item.id}>
              <div className="py-md-3 p-3 px-md-0">
                <div className="card">
                  <Link to="/order" state={{ Product: item }}>
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="card-img-top img-frame"
                    />
                  </Link>

                  <div className="card-body">
                    <h5 className="card-title text-truncate">
                      {item.title}
                    </h5>
                    <p className="card-text h-230">
                      {item.description}
                    </p>
                    <h4>₹ {Math.round(item.price * 80)}</h4>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <nav>
        <ul className="pagination justify-content-center align-items-center">
          <li className="page-item">
            <button className="page-link" onClick={handleprevious}>
              Previous
            </button>
          </li>

          <Stack spacing={2} className="my-4">
            <Pagination
              count={totalPages}
              page={page}
              onChange={(e, value) => setpage(value)}
              color="primary"
            />
          </Stack>

          <li className="page-item">
            <button className="page-link" onClick={handlenext}>
              Next
            </button>
          </li>
        </ul>
      </nav>
    </div>
  )
}

export default Product
