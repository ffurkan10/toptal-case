import React, { useEffect, useState } from 'react'
import Button from '../../elements/Button'
import { useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { type AppDispatch, type RootState } from '../../../store/Store';
import { showModal } from '../../../features/modal/modalSlice';
import { useScrollLock } from '../../../hooks/useScrollLock';
import TextInput from '../../elements/inputs/TextInput';
import { addNewUser } from '../../../features/users/userSlice';

const AddNewUserModal = () => {
    const dispatch = useDispatch<AppDispatch>();
    const location = useLocation();
    const { modalLocation } = useSelector((state:RootState) => state.modal);
    const { lockScroll, unlockScroll } = useScrollLock();

    const [data, setData] = useState({name: "", email: "", username: ""});

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setData({...data, [e.target.name]: e.target.value});
    }

    useEffect(() => {
        lockScroll();

        return () => {
        unlockScroll();
        };
    }, [lockScroll, unlockScroll]);

    //! bu başka bir sayfaya geçildiğinde modal ı kapatmak için
    useEffect(() => {
        if (location.pathname !== modalLocation) {
        dispatch(showModal(null));
        }
    }, [dispatch, location.pathname, modalLocation]);

    const handleSubmit = () => {
        if(data.name && data.email && data.username) {
            const newData = {
                name: data.name,
                email: data.email,
                username: data.username
            }
            dispatch(addNewUser(newData))
        }
    }

  return (
    <div onClick={() => dispatch(showModal(null))} className="fixed top-0 right-0 bottom-0 left-0 bg-modalBg flex justify-center items-center z-[9999] shadow-lg">
        <div onClick={(e) => e.stopPropagation()} className="w-[600px] h-auto p-5 rounded-lg flex flex-col justify-between items-center bg-white gap-5 overflow-y-auto">

            <h2 className='text-dark text-xl font-bold mb-5'>Add User</h2>

            <div className='flex flex-col gap-4 w-full'>
                <TextInput data={data.name} setData={(e) => handleChange(e)} name={"name"} labelText={"Name"} />
                <TextInput data={data.email} setData={(e) => handleChange(e)} name={"email"} labelText={"Email"} />
                <TextInput data={data.username} setData={(e) => handleChange(e)} name={"username"} labelText={"Username"} />
            </div>

            <div className='flex gap-4 w-full items-center justify-center'>
                <Button handleClick={handleSubmit} text={"Add"} />
                <Button handleClick={() => dispatch(showModal(null))} text={"Cancel"} />
            </div>
        </div>
    </div>
  )
}

export default AddNewUserModal