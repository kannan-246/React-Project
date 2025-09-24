import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import About from './Pages/About'
import Blog from './Pages/Blog'
import Shop from './Pages/Shop'
import Contact_us from './Pages/Contact_us'
import Pages from './Pages/Pages'
import FAQ from './Pages/FAQ'
import Dinamic_page from './Pages/Dinamic_page'
// import FAQ from './Companents/Pages/FAQContent'

const App = () => {
  return (
    <>
    <BrowserRouter>
    {/* <Context_provider> */}
      <Routes>

      <Route path='/' element={<Home />} />
      <Route path='/pages' element={<Pages/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/FAQ' element={<FAQ/>}/>
      <Route path='/shop' element={<Shop />} />
      <Route path='/blog' element={<Blog /> } />
      <Route path='/contact-us' element={<Contact_us />} />
      <Route path='/dynamic/:id' element={<Dinamic_page/>} />

      </Routes>
      {/* </Context_provider> */}
    </BrowserRouter>
    </>
  )
}

export default App
