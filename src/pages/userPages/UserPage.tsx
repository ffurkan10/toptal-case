import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch, RootState } from '../../store/Store'
import type { User } from '../../features/users/types'
import UserCard from '../../components/ui/cards/UserCard'
import Button from '../../components/elements/Button'
import { showModal } from '../../features/modal/modalSlice'

const UserPage = () => {
  const dispatch = useDispatch<AppDispatch>()
    const { users } = useSelector((state: RootState) => state.user)

  return (
    <div className="w-full min-h-screen flex justify-center flex-col items-start px-6 py-8 bg-background">
      <div className='w-full max-w-4xl mx-auto flex justify-end mb-4'>
        <Button handleClick={() => dispatch(showModal("addNewUser"))} text="Add New User" />
      </div>
        <div className="w-full max-w-4xl mx-auto flex flex-col gap-4">
            {users.map((user : User) => (
                <UserCard key={user.id} user={user} />
            ))}
        </div>
    </div>

  )
}

export default UserPage