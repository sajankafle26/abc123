import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Pages/Frontend/Home'
import Category from './Pages/Frontend/Category'
import Login from './Pages/Backend/Login'
import Dashboard from './Pages/Backend/Dashboard'
import AdminRoute from './Pages/Backend/AdminRoute'
import Admincategory from './Pages/Backend/Admincategory'

function App() {
  return (
     <>
     <BrowserRouter>
     <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/category/:cid' element={<Category/>}/>
      <Route path='/admin/' element={<Login/>}/>
      <Route path='/admin/dashboard' element={<AdminRoute><Dashboard/></AdminRoute>}/>
       <Route path='/adminCategory' element={<AdminRoute><Admincategory/></AdminRoute>}/>
     </Routes>
     </BrowserRouter>
     </>
  )
}

export default App