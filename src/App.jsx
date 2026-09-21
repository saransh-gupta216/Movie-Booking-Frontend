import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import BookingPage from './pages/BookingPage'
import LoginPage from './pages/Loginpage'
import SignupPage from './pages/SignupPage'


function App() {

  

  return (
    <>
    <BrowserRouter>
    <Routes>
        <Route path="/" element={<HomePage />} />
          <Route path="/booking" element={<BookingPage/>} />
          <Route path = "/login" element= {<LoginPage/>}/>
          <Route path = "/signup" element= {<SignupPage/>}/>
          
    </Routes> 
    </BrowserRouter>
  
    </>
  )



}

export default App
