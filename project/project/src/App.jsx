import {BrowserRouter,Link,Route,Routes} from 'react-router-dom'

import './App.css'
import Add from './pages/Add'
import View from './pages/View'
function App(){

   return(
    <>
      <BrowserRouter>
        <header className='h1'>
          <div className='na'>
          <Link to='/'><img src='/fox.jpg' className='fox'/></Link>
          
            <nav><h1 className='St'>Student Management</h1>
              <Link to='/Add'><button className='bt'>Add Student</button></Link>
              <Link to='/View'><button className='bt'>View student</button></Link> 
            </nav>
            </div>
        </header>
       
        <section className='s1'>
          
          <div className='d2'>
            <h2>ADD NEW STUDENTS</h2>
             <Link to='/Add'><button className='btn'>Add Student</button></Link>
          </div>
          <div className='d2'>
            <h2>VIEW STUDENTS</h2>
           <Link to='/View'> <button className='btn'>View student</button></Link>
          </div>
        </section>
          <Routes>
            <Route path="/Add" element={<Add/>}/>
            <Route path="/View" element={<View/>}/>
          </Routes>
      </BrowserRouter>
   </>
   )

}

export default App