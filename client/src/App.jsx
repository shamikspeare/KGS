import { Routes, Route } from 'react-router';
import Home_Page from './pages/Home_Page';
import AboutUs_Page from './pages/AboutUs_Page';
import Projects_Page from './pages/Projects_Page';


function App() {

  return (
    <>

      <Routes>
        <Route path='/' element={<Home_Page />} />
        <Route path='/about-us' element={<AboutUs_Page />} />
        <Route path='/projects' element={<Projects_Page />} />
      </Routes>
    </>
  )
}

export default App
