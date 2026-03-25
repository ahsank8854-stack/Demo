import React from 'react' 
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.min.js'
import {BrowserRouter, Route,Routes} from 'react-router-dom'
import Home from './Component/Home'
import About from './Component/About'
import Header from './Component/Header'
import Footer from './Component/Footer'
import Error from './Component/Error'
import Contact from './Contact'

const App = () => {
  return (
<BrowserRouter>
<Header/>
<Routes>

  <Route path='/' element={<Home/>}/>
  <Route path='/about' element={<About/>}/>
  <Route path='*' element={<Error/>}/>
  <Route path='/contact' element={<Contact/>}/>

</Routes>
<Footer/>
</BrowserRouter>
  )
}

export default App