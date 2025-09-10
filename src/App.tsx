import { BrowserRouter as Router, Routes, Route} from "react-router-dom";
import Home from "./pages/Home";
import Header from "./components/layout/Header";
import UserPage from "./pages/userPages/UserPage";
import PostPage from "./pages/PostPage";
import ModalLayout from "./layout/ModalLayout";
import UserDetailPage from "./pages/userPages/UserDetailPage";
import MainLayout from "./layout/MainLayout";

const App = () => {
  
  return (
   <Router>
      <Header />
      <ModalLayout />
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/users" element={<UserPage />} />
          <Route path="/users/:id" element={<UserDetailPage />} />
          <Route path="/posts" element={<PostPage />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App