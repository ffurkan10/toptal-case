import { Link, useLocation } from "react-router-dom"

const Header = () => {
  const path = useLocation().pathname;

  return (
    <div className="w-full p-4 bg-primary text-black ">
      <div className="max-w-4xl mx-auto flex justify-between items-center">

        <h1 className="text-2xl font-bold text-white">Da Vinci Board Game App</h1>
        <div className="flex items-center gap-4">
          <Link style={{ textDecoration: path === "/" ? "underline" : "none" }} to="/" className="text-light">Home</Link>
          <Link style={{ textDecoration: path === "/users" ? "underline" : "none" }} to="/users" className="text-light">Users</Link>
          <Link style={{ textDecoration: path === "/posts" ? "underline" : "none" }} to="/posts" className="text-light">Posts</Link>
        </div>
      </div>
    </div>
  )
}

export default Header