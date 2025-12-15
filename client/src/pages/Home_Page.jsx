import React from 'react'
import Navbar from '../components/Navbar'
import AboutUs from '../components/AboutUs'
import Hero from '../components/Hero'
import Contact from '../components/Contact'
import Projects from '../components/Projects'
import Clients from '../components/Clients'
import Footer from '../components/Footer'
import { Toaster } from "react-hot-toast";


const Home_Page = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <AboutUs />
      <Projects />
      <Clients />
      <Contact />
      <Footer />
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 3000,
          style: {
            background: "#333",
            color: "#fff",
          },
        }} />
    </>
  )
}

export default Home_Page