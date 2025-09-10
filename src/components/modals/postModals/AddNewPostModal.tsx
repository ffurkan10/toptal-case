import React, { useEffect, useState } from 'react'
import Button from '../../elements/Button'
import { useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { type AppDispatch, type RootState } from '../../../store/Store';
import { showModal } from '../../../features/modal/modalSlice';
import { useScrollLock } from '../../../hooks/useScrollLock';
import TextInput from '../../elements/inputs/TextInput';
import { addNewPost } from '../../../features/posts/postSlice';
import type { NewPost } from '../../../features/posts/types';
import SelectInput from '../../elements/inputs/SelectInput';
import { setActiveSelect } from '../../../features/layout/layoutSlice';
import type { User } from '../../../features/users/types';

const AddNewPostModal = () => {
    const dispatch = useDispatch<AppDispatch>();
    const location = useLocation();
    const { modalLocation } = useSelector((state:RootState) => state.modal);
    const { users } = useSelector((state:RootState) => state.user);
    const { lockScroll, unlockScroll } = useScrollLock();

    const [data, setData] = useState({title: "", body: ""});
    const [selectedUser, setSelectedUser] = useState<User | null>(null);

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
        if(data.title && data.body) {
            const newData : NewPost = {
                userId: selectedUser?.id ?? 0,
                title: data.title,
                body: data.body
            }
            dispatch(addNewPost(newData))
        }
    }

  return (
    <div onClick={() => {dispatch(showModal(null)); }} className="fixed top-0 right-0 bottom-0 left-0 bg-modalBg flex justify-center items-center z-[9999] shadow-lg">
        <div onClick={(e) => {e.stopPropagation(); dispatch(setActiveSelect(""))}} className="w-[600px] h-auto p-5 rounded-lg flex flex-col justify-between items-center bg-white gap-5 overflow-y-auto">

            <h2 className='text-dark text-xl font-bold mb-5'>Add Post</h2>

            <div className='flex flex-col gap-4 w-full'>
                <SelectInput data={selectedUser} setData={setSelectedUser} name={"user"} labelText={"User"} initialOptions={users} />
                <TextInput data={data.title} setData={(e) => handleChange(e)} name={"title"} labelText={"Title"} />
                <TextInput data={data.body} setData={(e) => handleChange(e)} name={"body"} labelText={"Body"} />
            </div>

            <div className='flex gap-4 w-full items-center justify-center'>
                <Button handleClick={handleSubmit} text={"Add"} />
                <Button handleClick={() => dispatch(showModal(null))} text={"Cancel"} />
            </div>
        </div>
    </div>
  )
}

export default AddNewPostModal