import 'bootstrap/dist/css/bootstrap.min.css';
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import Home from './pages/Home'
import Register from './pages/Register'
import Login from './pages/Login'
import ToDoList from './pages/ToDoList';

function App() {

  return (
    <>
        <Header/>
<Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/register' element={<Register/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/todolist' element={<ToDoList/>}/>
     </Routes>
        <Footer/>
     
    </>
  )
}

export default App
