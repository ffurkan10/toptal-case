import type { Post } from '../../../features/posts/types'

const PostCard = ({post}: {post: Post}) => {
  return (
    <div className='bg-white rounded-lg shadow-md p-4 mb-4'>
        <h2 className='text-xl font-semibold'>{post.title}</h2>
        <p className='text-gray-600'>{post.body}</p>
    </div>
  )
}

export default PostCard