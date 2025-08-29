import 'bootstrap/dist/css/bootstrap.min.css';
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import Home from './pages/Home'
import Register from './pages/Register'
import Login from './pages/Login'
import ToDoList from './pages/ToDoList';
import Dashboard from './pages/Dashboard';
import AssignTask from './components/AssignTask';

function App() {

  return (
    <>
        <Header/>
<Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/register' element={<Register/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/todolist' element={<ToDoList/>}/>
      <Route path='/dashboard' element={<Dashboard/>}/>
      <Route path="/assign-task" element={<AssignTask />} />

     </Routes>
        <Footer/>
     
    </>
  )
}

export default App
