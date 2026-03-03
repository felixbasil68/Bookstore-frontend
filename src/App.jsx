import './App.css'
import Auth from './Common/Pages/Auth'
import Careers from './Common/Pages/Careers'
import Contact from './Common/Pages/Contact'
import Home from './Common/Pages/Home'
import Books from './Users/Pages/Books'
import Profile from './Users/Pages/Profile'
import ViewBook from './Users/Pages/ViewBook'
import AdminDashboard from './Admin/Pages/AdminDashboard'
import AdminBooks from './Admin/Pages/AdminBooks'
import AdminSettings from './Admin/Pages/AdminSettings'
import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import AdminCareers from './Admin/Pages/AdminCareers'
import Preloader from './Common/Pages/Preloader'
import Footer from './Common/Components/Footer'
import Pnf from './Common/Pages/Pnf'
import { ToastContainer } from 'react-toastify'
import PaymentSuccess from './Common/Pages/PaymentSuccess'
import PaymentError from './Common/Pages/PaymentError'

function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setTimeout(() => {
      setLoading(false)
    }, 2000)
  }, [])

  return (
    
      <div>
        <Routes>
          {/* common */}
          <Route path='/' element={loading ? <Preloader /> : <Home />} />
          <Route path='/login' element={<Auth />} />
          <Route path='/register' element={<Auth register />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/careers' element={<Careers />} />

          {/* user */}
          <Route path='/books' element={<Books />} />
          <Route path='/profile' element={<Profile />} />
          <Route path='/view/:id/book' element={<ViewBook />} />
          <Route path='/payment-success' element={<PaymentSuccess />} />
          <Route path='/payment-error' element={<PaymentError />} />

          {/* admin */}
          <Route path='/admin-dashboard' element={<AdminDashboard />} />
          <Route path='/admin-books' element={<AdminBooks />} />
          <Route path='/admin-careers' element={<AdminCareers />} />
          <Route path='/admin-setting' element={<AdminSettings />} />

          <Route path='/*' element={<Pnf />} />



          
        </Routes>
        <ToastContainer position="top-center" autoClose={2000} theme='colored'/>
        <Footer />
      </div>
      
    
  )
}

export default App
