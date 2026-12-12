import { useEffect } from 'react'
import Navbar from './components/Navbar'
import { BrowserRouter as Router, Routes, Route, Link, useParams, useNavigate } from 'react-router-dom'
import Home from './Home'
import { fetchCurrentUser } from './features/authentication/authSlice';
import { useDispatch } from 'react-redux';
import Carts from './Carts';
import Groceries from './Groceries';
import Fashion from './Fashion';
import ClearancePage from './ClearancePage';
import Circle from './Circle'
import Cart from './Cart'
import Also from './Also'
import Appliance from './Appliance'
import Loom from './Loom'
import Logmax from './pages/Logmax'
import AdminLayout from './components/admin/AdminLayout'
import DashboardOverview from './pages/admin/DashboardOverveiw'
import Products from './pages/admin/Products'
import Customers from './pages/admin/Customers'
import Orders from './pages/admin/Orders'
// import ManageShippingAddress from './pages/admin/ManageShippingAddress'
// import ManageShoppingCart from './pages/admin/ManageShoppingCart'
import Login from './pages/Login'
import Product from './pages/Product'
import LogIn from './pages/admin/LogIn'


function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchCurrentUser());
  }, [dispatch]);

  return (
    <>
      <Router>
        <Navbar />
        <footer>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/Carts" element={<Carts />} />
            <Route path="http://127.0.0.1:3000/contact" element={<Groceries />} />
            <Route path="/fashion" element={<Fashion />} />
            <Route path="/circle" element={<Circle />} />
            <Route path="/groceries" element={<Groceries />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/loom" element={<Loom />} />
            <Route path="/appliance" element={<Appliance />} />
            <Route path="/clearancePage" element={<ClearancePage />} />
            <Route path="/also" element={<Also />} />          
            <Route path="/logmax" element={<Logmax />} />                      
            <Route path="/product" element={<Product />} />



            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<DashboardOverview />} />
               <Route path="products" element={<Products />} />
              <Route path="orders" element={<Orders />} />
              <Route path="customers" element={<Customers />} />
              <Route path="logIn" element={<LogIn/>} />
              {/* <Route path="shippingAddress" element={<ManageShippingAddress />} />
              <Route path="shoppingCart" element={<ManageShoppingCart />} />  */}

            </Route>

          </Routes>
        </footer>
      </Router>
    </>
  )
}

export default App;
