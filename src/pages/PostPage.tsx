import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch, RootState } from '../store/Store'
import type { Post } from '../features/posts/types'
import PostCard from '../components/ui/cards/PostCard'
import Button from '../components/elements/Button'
import { showModal } from '../features/modal/modalSlice'

const PostPage = () => {

  const dispatch = useDispatch<AppDispatch>()
  const { posts } = useSelector((state:RootState) => state.post)

  return (
    <div className='w-full min-h-screen flex flex-col justify-center items-start px-6 py-8 bg-background'>
      <div className='w-full max-w-4xl mx-auto flex justify-end mb-4'>
          <Button handleClick={() => dispatch(showModal("addNewPost"))} text="Add New Post" />
      </div>
      <div className="w-full max-w-4xl mx-auto flex flex-col gap-4">
        {posts.map((post:Post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  )
}

export default PostPage