import { useSelector } from 'react-redux';
import type { RootState } from '../store/Store';
import AddNewPostModal from '../components/modals/postModals/AddNewPostModal';
import AddNewUserModal from '../components/modals/userModals/AddNewUserModal';
import UpdatePostModal from '../components/modals/postModals/UpdatePostModal';
import UpdateUserModal from '../components/modals/userModals/UpdateUserModal';
import AddNewPostFromDetailModal from '../components/modals/postModals/AddNewPostFromDetailModal';

const ModalLayout = () => {

    const { modalType } = useSelector((state:RootState) => state.modal);


  return (
    <>
        {modalType === "addNewPost" && <AddNewPostModal />}
        {modalType === "addNewPostFromDetail" && <AddNewPostFromDetailModal />}
        {modalType === "addNewUser" && <AddNewUserModal />}
        {modalType === "updateUser" && <UpdateUserModal />}
        {modalType === "updatePost" && <UpdatePostModal />}
    </>
  )
}

export default ModalLayout