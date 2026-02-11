// import React from 'react'
// import Product from './Product'
import { Link, useLocation } from 'react-router-dom'
import Rating from '@mui/material/Rating';
import Stack from '@mui/material/Stack';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import * as React from 'react';
import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select'
import { useDispatch } from 'react-redux';
import { addToCart } from '../slice/cartSlice';



const Order = () => {

    const [quantity, setquantity] = React.useState(1);

    const handleChange = (event) => {
        setquantity(event.target.value);
    };


    const location = useLocation();
    const dispatch = useDispatch();

    const product = location.state?.Product


    return (
        <div className='container'>

            <div className='row mt-3'>


                <div className="col-lg-4 ">
                    <div>
                        <img src={product.thumbnail} className=" img-frame" alt="..." />
                    </div>
                </div>

                <div className="col-lg-4 ">
                    <h3 className="card-title text-large mb-2 mt-4 roboto">{product.title}</h3>

                    <div className='pt-4'>
                        <h6 className="card-title text-large lh-base">{product.description}</h6>
                    </div>

                    <div className='pt-4'>
                        <h3 className='text-muted font-16'>Note : {product.returnPolicy}</h3>
                        <div className='d-flex'>
                            <div>
                                <h4 className="">{Math.ceil(product.rating)}</h4>
                            </div>
                            <div>
                                <Stack spacing={1}>
                                    <Rating name="half-rating" defaultValue={Math.ceil(product.rating)} precision={0.5} readOnly />
                                </Stack>
                            </div>
                        </div>

                        <div>
                            <h6 className="">{product.warrantyInformation}</h6>
                        </div>
                    </div>

                    <hr />
                    <div className='d-flex align-items-center'>
                        <div>
                            <h5 className='text-muted line-through mb-0'> -{product.discountPercentage}%</h5>
                        </div>

                        <div>
                            <h3 className='ps-3 mb-0'> ₹{Math.round(product.price * 80)}</h3>
                        </div>
                    </div>


                </div>


                <div className="col-lg-4 px-5 ">
                    <Card>

                        <CardContent>
                            <Typography gutterBottom variant="h5" component="div">
                                <h3 className='mb-0 fw-bold'> ₹{Math.round(product.price * 80)}</h3>
                            </Typography>
                            <Typography variant="body2 h5 text-muted" >
                                {product.shippingInformation}
                            </Typography>
                        </CardContent>

                        <div className='ps-3'>
                            <h3 className='text-bold text-success font-16'>{product.availabilityStatus}</h3>
                        </div>


                        <div className='py-2'>
                            <Box className='w-100 '>
                                <FormControl size='small' className='ps-1' sx={{ m: 1, minWidth: 260 }}>
                                    <InputLabel id="demo-simple-select-label">Select Quantity</InputLabel>
                                    <Select
                                        labelId="demo-simple-select-label"
                                        id="demo-simple-select"
                                        value={quantity}
                                        label="Select Quantity"
                                        onChange={handleChange}
                                    >
                                        <MenuItem value={1}>1</MenuItem>
                                        <MenuItem value={2}>2</MenuItem>
                                        <MenuItem value={3}>3</MenuItem>
                                        <MenuItem value={4}>4</MenuItem>
                                        <MenuItem value={5}>5</MenuItem>
                                    </Select>
                                </FormControl>
                            </Box>
                        </div>

                        <div className="text-center pb-3 p-3">
                            <Link to="/addtocart">
                                <Button size="large w-100 border rounded-3 border-primary" onClick={() => dispatch(addToCart({ product, quantity }))}>Add to cart</Button>
                            </Link>
                        </div>
                    </Card>


                </div>

            </div>
        </div >
    )
}

export default Order