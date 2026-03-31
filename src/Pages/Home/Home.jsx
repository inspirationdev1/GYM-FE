import React from 'react'
import Login from '../../Components/Login/Login'
import Signup from '../../Components/Signup/Signup'
import { apiUrl } from '../../../environment';

const Home = () => {
    return (
        <div className='w-full h-screen'>
            <div className='border-2 border-slate-800 bg-slate-800 text-white p-5 font-semibold text-xl'>
                Welcome To Gym Management System
            </div>
            <div className='w-full bg-cover flex justify-center h-full bg-[url("https://images.pexels.com/photos/841125/pexels-photo-841125.jpeg")]'>
                <div className='w-full lg:flex gap-32'>

                    <Login />

                    <Signup />

                </div>

            </div>
        </div>
    )
}

export default Home