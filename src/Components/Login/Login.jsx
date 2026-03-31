import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
// import { baseUrl } from "../../../environment";
import { apiUrl } from '../../../environment'
const Login = () => {
    const [loginField, setLoginField] = useState({ "userName": "", "password": "" });
    const navigate = useNavigate();

    

    const handleLogin = async () => {
       // sessionStorage.setItem("isLogin", true);

        //      axios.get(`${baseUrl}/feestype/fetch-single/${id}`)
        //   .then((resp) => {
        //     Formik.setFieldValue("feestype_name", resp.data.data.feestype_name);
        //     Formik.setFieldValue("feestype_codename", resp.data.data.feestype_codename);
        //     setEditId(resp.data.data._id);
        //   })
        //   .catch((e) => {
        //     console.log("Error  in fetching edit data.");
        //   });

        // await axios.post('http://localhost:4000/auth/login',loginField,{withCredentials:true}).then((response)=>{
        // await axios.post('http://localhost:4000/auth/login', loginField).then((response) => {
        await axios.post(`${apiUrl}/auth/login`, loginField, { withCredentials: true }).then((response) => {
            console.log(response.data);
            localStorage.setItem('gymName', response.data.gym.gymName);
            localStorage.setItem('gymPic', response.data.gym.profilePic);
            localStorage.setItem('isLogin', true);
            localStorage.setItem('token', response.data.token);
            navigate('/Dashboard');

        }).catch(err => {
            const errorMessage = err.response.data.error;
            toast.error(errorMessage);
            // console.log(errorMessage);
        });
    }


    const handleOnChange = (event, name) => {
        setLoginField({
            ...loginField,
            [name]: event.target.value
        });
    };


    return (
        <div className='w-1/3 p-10 mt-20 ml-20 bg-gray-50/50 h-fit'>
            <div className='font-sans text-white text-center text-3xl'>Login</div>

            <input
                value={loginField.userName} onChange={(event) => { handleOnChange(event, "userName") }}
                type="text"
                className="w-full my-10 p-3 rounded-lg border border-gray-300 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter Username"
            />

            <input
                value={loginField.password} onChange={(event) => { handleOnChange(event, "password") }}
                type="password"
                className="w-full mb-10 p-3 rounded-lg border border-gray-300 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter Password"
            />

            <div className='p-2 w-[80%] border-2 bg-slate-800 mx-auto rounded-lg text-white text-center text-lg hover:bg-white hover:text-black font-semibold cursor-pointer' onClick={() => { handleLogin() }}>Login</div>

            <ToastContainer />
        </div>
    )
}

export default Login