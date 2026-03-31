import React from 'react'
import ClearIcon from '@mui/icons-material/Clear'
import { apiUrl } from '../../../environment'

const Modal = ({ handleClose, content, header }) => {
    return (
        // <div className='w-full h-[100px] fixed bg-black/50 text-black top-0 left-0 flex justify-center '>
        //     <div className='w-1/2 bg-white rounded-lg h-fit mt-32 p-5'>
        //         <div className='flex justify-between'>
        //             <div className='text-4xl font-semibold'>{header}</div>
        //             <div onClick={()=>handleClose()}><ClearIcon sx={{fontSize:"32px"}}  /></div>
        //         </div>
        //         <div className='mt-10'>
        //             {content}
        //         </div>
        //     </div>
        // </div>
        <div className="fixed inset-0 bg-black/50 flex justify-center items-start z-50">
            <div className="w-1/2 bg-white rounded-lg mt-32 p-5">
                <div className="flex justify-between items-center">
                    <div className="text-4xl font-semibold text-black">
                        {header}
                    </div>
                    <div
                        onClick={handleClose}
                        className="cursor-pointer"
                    >
                        <ClearIcon sx={{ fontSize: "32px" }} />
                    </div>
                </div>

                <div className="mt-10 text-black">
                    {content}
                </div>
            </div>
        </div>

    )
}

export default Modal