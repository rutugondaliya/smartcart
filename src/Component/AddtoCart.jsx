import React  from 'react';
import { useDispatch, useSelector } from 'react-redux';
import ClearIcon from '@mui/icons-material/Clear';

import { removeCart } from '../slice/cartSlice';

const AddtoCart = () => {

    const cartItems = useSelector(state => state.cart.items);
    const dispatch = useDispatch()


    if (cartItems.length === 0) {
        return <h2 className="text-center">Cart is empty</h2>;
    }

    const totalPrice = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity * 80,
        0
    );


    return (
        <div className="container  mt-4">
            {cartItems.map(item => (
                <div>
                    <div className="d-flex border my-3 justify-content-between">
                        <div>
                            <div key={item.id} className=" p-3 mb-3">
                                <h4>{item.title}</h4>
                                <p>Quantity: {item.quantity}</p>
                                <p className='fw-bold'>Price: ₹{Math.round(item.price * 80)}</p>
                            </div>
                        </div>

                        <div className='d-flex justify-content-end'>
                            <div>
                                <div className='p-3 '>
                                    <img src={item.thumbnail} alt={item.title} className='w-50' />
                                </div>
                            </div>

                            <div >
                                <button
                                    className="btn btn-link p-0 ms-3"
                                >
                                    <ClearIcon color="error" 
                                    onClick={() => dispatch(removeCart(item.id))}
                                    />
                                </button>
                            </div>
                        </div>

                    </div>



                </div>



            ))}

            <h3 className="text-end ">
                Grand Total : ₹{Math.round(totalPrice)}
            </h3>

        </div>
    );
};

export default AddtoCart;
