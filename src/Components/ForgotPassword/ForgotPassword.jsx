import React, { useState } from 'react'
import Loader from '../Loader/Loader';
import axios from 'axios';
import {toast,ToastContainer} from 'react-toastify';
import { apiUrl } from '../../../environment'

const ForgotPassword = () => {
    const [emailSubmit, setEmailSubmit] = useState(false);
    const [otpValidate,setOtpValidate] = useState(false);
    const [loader,setLoader]=useState(false);
    const [contentValue, setContentValue] = useState("Submit Your Email");
    const [inputField,setInputField] = useState({email:"",otp:"",newPassword:""});

      const sendOtp= async ()=>{
        setLoader(true);
        await axios.post(`${apiUrl}/auth/reset-password/sendOtp`,{email:inputField.email}, { withCredentials: true }).then((response)=>{
            setEmailSubmit(true);
            setContentValue("Submit Your OTP");
            toast.success(response.data.message)
            setLoader(false);
        }).catch(err=>{
            toast.error("Some technical issue while sending mail");
            console.log(err);
            setLoader(false);
        });
    }

    const verifyOtp= async ()=>{
        setLoader(true);
        await axios.post(`${apiUrl}/auth/reset-password/checkOtp`,{email:inputField.email,otp:inputField.otp}, { withCredentials: true }).then((response)=>{
            setOtpValidate(true);
            setContentValue("Submit Your New Password");
            toast.success(response.data.message)
            setLoader(false);
        }).catch(err=>{
            toast.error("Some technical issue while sending mail");
            console.log(err);
            setLoader(false);
        });
    }

    const changePassword= async ()=>{
        setLoader(true);
        await axios.post(`${apiUrl}/auth/reset-password`,{email:inputField.email,newPassword:inputField.newPassword}, { withCredentials: true }).then((response)=>{
            
            toast.success(response.data.message)
            setLoader(false);
        }).catch(err=>{
            toast.error("Some technical issue while sending mail");
            console.log(err);
            setLoader(false);
        });
    }

    const hanldeSubmit = () => {
        if (!emailSubmit) {
            sendOtp();
        }else if (emailSubmit && !otpValidate){
            
            verifyOtp();
        }else{
            changePassword();
        }
    }

  
    const handleOnChange =(event,name)=>{
        setInputField({...inputField,[name]:event.target.value})
    }

    

    return (
        <div className='w-full'>
            <div className='w-full mb-5'>
                <div>Enter Your Email</div>
                <input
                    type="text" value={inputField.email} onChange={(event)=>{handleOnChange(event,"email")}}
                    className="w-1/2 p-2 rounded-lg border border-gray-300 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter Email"
                />
            </div>
            {
                emailSubmit && <div className='w-full mb-5'>
                <div>Enter Your OTP</div>
                <input
                    type="text" value={inputField.otp} onChange={(event)=>{handleOnChange(event,"otp")}}
                    className="w-1/2 p-2 rounded-lg border border-gray-300 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter OTP"
                />
            </div>
            }
            {
                otpValidate && <div className='w-full mb-5'>
                <div>Enter Your New Password</div>
                <input
                    type="password" value={inputField.newPassword} onChange={(event)=>{handleOnChange(event,"newPassword")}}
                    className="w-1/2 p-2 rounded-lg border border-gray-300 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter New Password "
                />
            </div>
            }
            
            <div className='bg-slate-800 text-white mx-auto w-2/3 p-3 rounded-lg text-center font-semibold cursor-pointer border-2 hover:bg-white hover:text-black' onClick={() => hanldeSubmit()}>{contentValue}</div>
           {loader && <Loader />} 
           <ToastContainer />
        </div>
    )
}

export default ForgotPassword