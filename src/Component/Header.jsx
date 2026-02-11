import React from 'react'
import { Link } from 'react-router-dom'
import { styled } from '@mui/material/styles';
import Badge, { badgeClasses } from '@mui/material/Badge';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCartOutlined';
import { useSelector } from 'react-redux';

const Header = () => {

    const CartBadge = styled(Badge)`
     & .${badgeClasses.badge} {
    top: -12px;
    right: -6px;
  }
`;

    const cartItems = useSelector(state => state.cart.items);

    return (
        <div>
            <nav className="navbar navbar-expand-lg navbar-light bg-light ">
                <div className="container border-bottom py-3">
                    <Link className="navbar-brand fs-3 fw-bold" to="/">SmartBuy</Link>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse " id="navbarNav">
                        <ul className="navbar-nav  ms-auto">
                            <li className="nav-item roboto fw-bolder"><Link className='nav-link' to="/">Shop</Link></li>
                            <li className="nav-item"><Link className='nav-link' to="addtocart">
                                <CartBadge badgeContent={cartItems.length} color="primary">
                                    <ShoppingCartIcon fontSize="small" />
                                </CartBadge>
                            </Link></li>
                        </ul>
                    </div>
                </div>
            </nav>
        </div>
    )
}

export default Header
