import { useDispatch } from 'react-redux';
import type { Post } from '../../../features/posts/types'
import { IoIosCloseCircleOutline } from "react-icons/io";
import type { AppDispatch } from '../../../store/Store';
import { deletePost } from '../../../features/posts/postSlice';

const PostCard = ({post}: {post: Post}) => {

  const dispatch = useDispatch<AppDispatch>();

  return (
    <div className='bg-white rounded-lg shadow-md p-4 gap-2 flex flex-col relative group'>
      <h2 className='text-lg font-semibold'>{post.title}</h2>
      <p className='text-sm text-gray-600'>{post.body}</p>
      <IoIosCloseCircleOutline onClick={() => dispatch(deletePost(post.id))} size={20} color='red' className='absolute top-4 right-4 cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity' />
    </div>
  )
}

export default PostCard