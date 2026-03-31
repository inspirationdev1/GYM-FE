import React, { useState, useEffect } from 'react'
import HomeIcon from '@mui/icons-material/Home';
import GroupIcon from '@mui/icons-material/Group';
import LogoutIcon from '@mui/icons-material/Logout';
import { WiSunrise, WiDaySunny, WiSunset, WiNightClear } from "react-icons/wi";
import { Link,useLocation,useNavigate } from 'react-router-dom';
import { apiUrl } from '../../../environment'
const Sidebar = () => {
    const [greeting, setGreeting] = useState("");
    const location = useLocation(); //Get the Current Location
    const navigate = useNavigate();

    const greetingMessage = () => {
        const currentHour = new Date().getHours();
        if (currentHour < 12) {
            setGreeting("Good Morning");
        } else if (currentHour < 18) {
            setGreeting("Good Afternoon");
        } else if (currentHour < 21) {
            setGreeting("Good Evening");
        } else {
            setGreeting("Good Night");
        }

    }

    const getGreetingIcon = () => {
        const currentHour = new Date().getHours();

        if (currentHour < 12) {
            return <WiSunrise className="text-4xl text-yellow-400" />;
        }
        else if (currentHour < 18) {
            return <WiDaySunny className="text-4xl text-yellow-500" />;
        }
        else if (currentHour < 21) {
            return <WiSunset className="text-4xl text-orange-500" />;
        }
        else {
            return <WiNightClear className="text-4xl text-blue-300" />;
        }
    };


    useEffect(() => {
        greetingMessage();
    }, [])

    const handleLogout = async()=>{
        localStorage.clear();
        navigate('/');
    }

    return (
        <div className='w-1/4 h-screen border-2 bg-black text-white p-5 font-extralight'>
            <div className='text-center text-2xl'>
                {localStorage.getItem('gymName')} 
            </div>
            <div className='flex gap-5 my-5'>
                <div className='w-[100px] h-[100px] rounded-lg'>
                    <img alt='gym pic' className='w-full h-full rounded-full' src={localStorage.getItem('gymPic')} />
                </div>
                <div>
                    
                    <div className="flex items-center gap-3">
                        <span className="text-2xl font-semibold">{greeting}</span>
                        {getGreetingIcon()}
                    </div>

                    <div className='text-xl mt-1 font-semibold'>
                        admin
                    </div>
                </div>


            </div>
            <div className='mt-10 py-10 border-t-2 border-gray-700'>

                <Link to='/Dashboard' className={`flex items-center gap-8 font-semibold text-xl bg-slate-800 p-3 rounded-xl cursor-pointer hover:bg-linear-to-r  from-indigo-500 via-purple-500 to-pink-500 hover:text-black ${location.pathname==="/Dashboard"?'border-2 bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500':null}`}>
                    <div><HomeIcon /></div>
                    <div>Dashboard</div>
                </Link>

                <Link to='/Member' className={`flex items-center mt-5 gap-8 font-semibold text-xl bg-slate-800 p-3 rounded-xl cursor-pointer hover:bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 hover:text-black ${location.pathname==="/Member"?'border-2 bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500':null}`}>
                    <div><GroupIcon /></div>
                    <div>Members</div>
                </Link>

                <div onClick={()=>{handleLogout()}} className="flex items-center mt-5 gap-8 font-semibold text-xl bg-slate-800 p-3 rounded-xl cursor-pointer hover:bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 hover:text-black">
                    <div><LogoutIcon /></div>
                    <div>Logout</div>
                </div>
            </div>


        </div>
    )
}

export default Sidebar