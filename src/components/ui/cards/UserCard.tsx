import { Link } from "react-router-dom"
import type { User } from "../../../features/users/types"
import { useDispatch } from "react-redux";
import { type AppDispatch } from "../../../store/Store";
import { setSelectedUser } from "../../../features/users/userSlice";

const UserCard = ({ user }: { user: User }) => {
  
  const dispatch = useDispatch<AppDispatch>();

  return (
    <div className="w-full p-4 rounded shadow bg-white flex justify-between items-center">
      <div className="flex flex-col gap-1">
        <h2 className="text-lg font-semibold">{user.username}</h2>
        <p className="text-sm text-gray-600">{user.name}</p>
        <p className="text-sm text-gray-600">{user.email}</p>
      </div>
      <div className="bg-primary rounded px-4 py-2 cursor-pointer hover:bg-blue-600">
        <Link to={`/users/${user.id}`} onClick={() => dispatch(setSelectedUser(user))} className="text-white">Detail</Link>
      </div>
    </div>
  )
}

export default UserCard