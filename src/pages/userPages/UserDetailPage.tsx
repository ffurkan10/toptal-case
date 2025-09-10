import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { type AppDispatch, type RootState } from "../../store/Store";
import { useEffect, useState } from "react";
import type { User } from "../../features/users/types";
import type { Post } from "../../features/posts/types";
import { showModal } from "../../features/modal/modalSlice";
import Button from "../../components/elements/Button";
import { CiEdit } from "react-icons/ci";
import { deletePost, setSelectedPost, setUserPosts } from "../../features/posts/postSlice";
import { setSelectedUser } from "../../features/users/userSlice";
import { IoIosCloseCircleOutline } from "react-icons/io";

const UserDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch<AppDispatch>()
  const {users} = useSelector((state: RootState) => state.user);
  const {posts, userPosts} = useSelector((state: RootState) => state.post);
  const [user, setUser] = useState<User | undefined>(undefined);

  useEffect(() => {
    if (!id) return; 
    const foundUser = users.find((user: User) => user.id === parseInt(id));
    setUser(foundUser);
  }, [id, users]);

  useEffect(() => {
    if (!id) return; 
    const filteredPosts = posts.filter((post: Post) => post.userId === parseInt(id));
    dispatch(setUserPosts(filteredPosts));
  }, [id]);


  return (
    <div className="w-full min-h-screen flex justify-center flex-col items-start px-6 py-8 bg-background">
        <div className='w-full max-w-4xl mx-auto flex justify-end mb-4'>
            <Button handleClick={() => dispatch(showModal("addNewPostFromDetail"))} text="Add New Post" />
        </div>
        <div className="w-full max-w-4xl mx-auto p-4 flex flex-col gap-4">
            {user ? (
                <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-4">
                        <h2 className="text-2xl font-bold">{user.username}</h2>
                        <CiEdit className="text-primary cursor-pointer" onClick={() => {dispatch(showModal("updateUser")); dispatch(setSelectedUser(user));}} size={25}/>
                    </div>
                    <p><strong>Name:</strong> {user.name}</p>
                    <p><strong>Email:</strong> {user.email}</p>
                    <p><strong>Phone:</strong> {user.phone}</p>
                    <p><strong>Website:</strong> {user.website}</p>
                    <p><strong>Company:</strong> {user?.company?.name}</p>
                    <p><strong>Address:</strong> {user?.address?.street}, {user?.address?.suite}, {user?.address?.city}, {user?.address?.zipcode}</p>
                </div>
            ) : (
                <p>User not found</p>
            )}
            <div className="mt-6 flex flex-col gap-2">
                <h3 className="text-xl font-semibold mb-4">Posts by {user?.username}</h3>
                {userPosts?.length > 0 ? (
                    <div className="flex flex-col gap-4">
                        {userPosts?.map((post: Post) => (
                            <div key={post.id} className="rounded shadow bg-white p-4 relative group">
                                <h4 className="font-semibold">{post.title}</h4>
                                <p>{post.body}</p>
                                <CiEdit onClick={() => {dispatch(showModal("updatePost")); dispatch(setSelectedPost(post));}} size={20} className="absolute top-4 right-12 text-primary cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity" />
                                <IoIosCloseCircleOutline onClick={() => dispatch(deletePost(post.id))} size={20} color='red' className='absolute top-4 right-4 cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity' />
                            </div>
                        ))}
                    </div>
                ) : (
                    <p>No posts found</p>
                )}
            </div>
        </div>
    </div>
  )
}

export default UserDetailPage