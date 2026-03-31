import React, { useState } from 'react'
import './Signup.css'
import Modal from '../Modal/Modal'
import ForgotPassword from '../ForgotPassword/ForgotPassword';
import axios from 'axios';
import Stack from '@mui/material/Stack';
import LinearProgress from '@mui/material/LinearProgress';
import {toast,ToastContainer} from 'react-toastify';
import { apiUrl } from '../../../environment';

const Signup = () => {
    const [forgotPassword, setForgotPassword] = useState(false);
    const [inputField, setInputField] = useState({ gymName: "", email: "", userName: "", password: "", profilePic: "https://images.pexels.com/photos/116078/pexels-photo-116078.jpeg" });
    const [loaderImage, setLoaderImage] = useState(false);
    const handleClose = () => {
        setForgotPassword(prev => !prev);
    }

    const handleOnChange = (event, name) => {
        setInputField({ ...inputField, [name]: event.target.value })
    }
    

    const uploadImage = async (event) => {
        setLoaderImage(true);
        console.log("Image Uploading");
        const files = event.target.files;
        const data = new FormData();
        data.append('file', files[0]);
        //da3dxqer8
        // gym-management
        data.append('upload_preset', 'gym-management');
        try {
            const response = await axios.post('https://api.cloudinary.com/v1_1/da3dxqer8/image/upload', data, { withCredentials: true });
            console.log(response);
            const imageUrl = response.data.url;
            setLoaderImage(false);
            setInputField({ ...inputField, ['profilePic']: imageUrl });
        } catch (err) {
            console.log(err);
            setLoaderImage(false);
        }
    }

    const handleRegister = async()=>{
        await axios.post(`${apiUrl}/auth/register`,inputField, { withCredentials: true }).then((response)=>{
            const successMsg = response.data.message;
            toast.success(successMsg);
            

        }).catch(err=>{
            const errorMessage = err.response.data.error;
            toast.error(errorMessage);
            
        });
    }

    return (
        <div className='customSignup w-1/3 p-10 mt-20 ml-20 bg-gray-50/50 h-[450px] overflow-y-auto'>
            <div className='font-sans text-white text-center text-3xl'>Register your Gym</div>
            <input
                type="text" value={inputField.email} onChange={(event) => { handleOnChange(event, "email") }}
                className="w-full my-10 p-2 rounded-lg border border-gray-300 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter Email"
            />
            <input
                type="text" value={inputField.gymName} onChange={(event) => { handleOnChange(event, "gymName") }}
                className="w-full mb-10 p-2 rounded-lg border border-gray-300 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter Gym Name"
            />
            <input
                type="text" value={inputField.userName} onChange={(event) => { handleOnChange(event, "userName") }}
                className="w-full mb-10 p-2 rounded-lg border border-gray-300 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter User Name"
            />
            <input
                type="password" value={inputField.password} onChange={(event) => { handleOnChange(event, "password") }}
                className="w-full mb-10 p-2 rounded-lg border border-gray-300 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter Password"
            />

            <input
                type="file"
                onChange={(e) => { uploadImage(e) }}
                className="w-full mb-10 p-2 rounded-lg border-2 bg-slate-800 mx-auto  text-white text-center text-lg hover:bg-white hover:text-black font-semibold cursor-pointer"
            />

            {loaderImage && <Stack sx={{ width: '100%', color: 'grey.500' }} spacing={2}>
                <LinearProgress color="secondary" />
            </Stack>}


            <img src={inputField.profilePic} className='mb-10 h-[250px] w-[250px]' />

            <div className='p-2 w-[80%] border-2 bg-slate-800 mx-auto rounded-lg text-white text-center text-lg hover:bg-white hover:text-black font-semibold cursor-pointer' onClick={()=>handleRegister()}>Register</div>
            <div className='p-2 w-[80%] mt-5 border-2 bg-slate-800 mx-auto rounded-lg text-white text-center text-lg hover:bg-white hover:text-black font-semibold cursor-pointer' onClick={() => handleClose()}>Forgot Passord</div>
            {forgotPassword && <Modal header="Forgot Password" handleClose={handleClose} content={<ForgotPassword />} />}
            <ToastContainer/>
        </div>
    )
}

export default Signup