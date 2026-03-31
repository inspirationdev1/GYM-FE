
import './App.css';
import Sidebar from './Components/Sidebar/Sidebar';
import Dashboard from './Pages/Dashboard/Dashboard';
import Home from './Pages/Home/Home';
import { Routes, Route,useNavigate } from 'react-router-dom';
import { useState,useEffect } from 'react';
import Member from './Pages/Member/Member';
import GeneralUser from './Pages/GeneralUser/GeneralUser';
import MemberDetail from './Pages/MemberDetail/MemberDetail';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin]=useState(false);

  useEffect(()=>{
      let isLogedIn = localStorage.getItem("isLogin");
      if (isLogedIn){
         setIsLogin(true);
         navigate('/Dashboard')
      }else{
        setIsLogin(false);
        navigate('/');
      }
  },[localStorage.getItem("isLogin")])

  return (
    <>
      <div className='flex'>
        {
          isLogin && <Sidebar />
        }
        
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/Dashboard' element={<Dashboard />} />
          <Route path='/Member' element={<Member />} />
          <Route path='/specific/:page' element={<GeneralUser/>}/>
          <Route path='/Member/:id' element={<MemberDetail />} />
        </Routes>
      </div>


    </>
  )
}

export default App
