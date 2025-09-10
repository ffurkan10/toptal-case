import { Link } from "react-router-dom"

const Home = () => {
  return (
    <div className="w-full min-h-screen flex justify-center items-center flex-col gap-4 bg-background">
        <h1 className="text-4xl font-bold text-dark">Welcome to Da Vinci Board Game App</h1>
        <Link to="/users" className="text-lg text-primary hover:underline">
          View Users
        </Link>
        <Link to="/posts" className="text-lg text-primary hover:underline">
          View Posts
        </Link>
    </div>
  )
}

export default Home