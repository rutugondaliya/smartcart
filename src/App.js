import { Route, Routes } from 'react-router-dom';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Header from './Component/Header';
import Shop from './Component/Shop';
import Order from './Component/Order';
import AddtoCart from './Component/AddtoCart';
import Listcategory from './Component/Listcategory';


function App() {
  return (
    <div>
      <Header />
      <Routes>
        <Route path='/' element={< Shop />} />
        <Route path='/order' element={< Order />} />
        <Route path='/addtocart' element={< AddtoCart />} />
        <Route path="/category/:name" element={<Listcategory />} />

      </Routes>
    </div>
  );
}

export default App;
