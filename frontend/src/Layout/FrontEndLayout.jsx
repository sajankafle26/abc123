import React from 'react'
import Header from '../Comp/Header'
import Footer from '../Comp/Footer'

function FrontEndLayout({children}) {
  return (
    <>
    <Header/>
    {children}
    <Footer/>
    </>
  )
}

export default FrontEndLayout