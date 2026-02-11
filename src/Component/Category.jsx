import React from 'react'
import { Link } from 'react-router-dom'

const Category = ({ catdata }) => {
  return (
    <div className="sidebar">
      <ul className="list-group">
        {catdata.map((item) => (
          <li
            key={item.slug}
            className="list-group-item bg-dark"
          >
            <Link
              to={`/category/${item.slug}`}
              className="nav-link text-white p-0"
            >
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Category
