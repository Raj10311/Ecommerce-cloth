import logo from './logo.svg';
import './App.css';
import { Route, Routes } from 'react-router-dom';
import Home from '../src/ecommerce/home';
import Signup from '../src/ecommerce/Signup';
import Login from './ecommerce/Login';
import Shop from './ecommerce/Shop';
import Adminlogin from './ecommerce/Adminlogin';
import Dashboard from './ecommerce/Dashboard';
import Header from './ecommerce/Header';
import Footer from './ecommerce/Footer';
import Sproduct from './ecommerce/Sproduct';
import Newsletter from './ecommerce/Newsletter';
import Cart from './ecommerce/Cart';
import OrderHistory from './ecommerce/OrderHistory';
import OrderDetails from './ecommerce/OrderDetails';
import ProductList from './ecommerce/ProductList';
import UserList from './ecommerce/UserList';
import Adminorder from './ecommerce/Adminorder';
import UserRoute from './ecommerce/UserRoute'
import AdminRoute from './ecommerce/AdminRoute';
import Payment from './ecommerce/Payment';

function App() {
  return (
    <>
      <div>
        <Header />
        <Routes>
          <Route exact path='/' element={<Home />} />
          <Route exact path='/signup' element={<Signup />} />
          <Route exact path='/login' element={<Login />} />
          <Route exact path='/adminlogin' element={<Adminlogin />} />
          

            <Route path='/shop' element={
              <UserRoute>
                <Shop />
              </UserRoute>
            } />

            <Route path='/product/:id' element={
              <UserRoute>
                <Sproduct />
              </UserRoute>
            } />

            <Route path='/cart' element={
              <UserRoute>
                <Cart />
              </UserRoute>
            } />

            <Route path='/history' element={
              <UserRoute>
                <OrderHistory />
              </UserRoute>
            } />

            <Route path='/orderDetails/:id' element={
              <UserRoute>
                <OrderDetails />
              </UserRoute>
            } />
            <Route path='/payment/:id' element={
              <UserRoute>
                <Payment/>
              </UserRoute>
            } />

            {/* ADMIN ONLY ROUTES */}
            <Route path='/dashboard' element={
              <AdminRoute>
                <Dashboard />
              </AdminRoute>
            } />

            <Route path='/productlist' element={
              <AdminRoute>
                <ProductList />
              </AdminRoute>
            } />

            <Route path='/userlist' element={
              <AdminRoute>
                <UserList />
              </AdminRoute>
            } />

            <Route path='/adminorder' element={
              <AdminRoute>
                <Adminorder />
              </AdminRoute>
            } />

          </Routes>       

        <Newsletter />
        <Footer />

      </div>
    </>

  );
}

export default App;
