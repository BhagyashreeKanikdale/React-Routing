
import './App.css'
import{Route, Routes} from 'react-router'
import Home from './Components/Home'
import About from './Components/About'
import Contact from './Components/Contact'
import Navbar from './Components/Navbar'
import College from './Components/College'
import Students from './Components/Students'
import Department from './Components/Department'
import Faculty from './Components/Faculty'
import Login from './Components/Login'
import Blog from './Components/Blog'
import Userlist from './Components/Userlist'
import Userdetails from './Components/Userdetails'

function App() {
 
  return (
    <>
    <Navbar/>
    <Routes>
      
      <Route path='/' element={<Home/>}/>

      <Route path="Userlist" element={<Userlist/>}/>
      <Route path='Userlist/:id' element={<Userdetails/>}/>
        <Route path='about' element={<About/>}/>
        <Route path='contact' element={<Contact/>}/>
        <Route path='user'>
        <Route path='login' element={<Login/>}/>
        <Route path='blog' element={<Blog/>}/>
        </Route>

        <Route path='college' element={<College/>}>
          <Route index element={<Students/>}/>
          <Route path='department' element={<Department/>}/>
          <Route path='faculty' element={<Faculty/>}/>
       </Route>
       
      </Routes>
    </>
  )
}

export default App
