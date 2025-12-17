
import './App.css';
import Home from './pages/Home';
import Header from './components/Header';
import Footer from './components/Footer';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ProductDetail from './pages/ProductDetail';
import { useState } from 'react';
import {ToastContainer} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Cart from './pages/Cart';

function App() {
  const [cartItems, setcartItems] = useState([]);

  return (
    <div className="App">
      
      <Router>
        <div>
          <ToastContainer theme='dark' position='top-center' />
          <Header cartItems={cartItems}/>
          <Routes>
            <Route path='/' element= {<Home/>}/>
            <Route path='/search' element= {<Home/>}></Route>
            <Route path='/product/:id' element= {<ProductDetail cartItems= {cartItems} setcartItems={setcartItems}/>}></Route>
            <Route path='/cart' element= {<Cart cartItems= {cartItems} setcartItems={setcartItems}/>}></Route>
          </Routes>
        </div>
    <Footer/> 
    </Router>
    </div>
  );
}

export default App;
