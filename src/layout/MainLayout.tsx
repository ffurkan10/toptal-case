import { Outlet } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { setActiveSelect } from '../features/layout/layoutSlice'
import { useEffect } from 'react'
import { getUsers } from '../features/users/userSlice'
import { getAllPosts } from '../features/posts/postSlice'
import { type AppDispatch } from '../store/Store'

const MainLayout = () => {

  const dispatch = useDispatch<AppDispatch>()

   useEffect(() => {
        dispatch(getUsers())
        dispatch(getAllPosts())
    }, [])

  return (
    <>
      <main>

        <div onClick={() => {dispatch(setActiveSelect(""))}}>
          <div className='w-full h-full'>
            <Outlet />
          </div>
        </div>
      </main>
    </>
  )
}

export default MainLayout