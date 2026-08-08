

import './App.css'
import { Routes,Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import Blog from './pages/Blog'
import BlogDetails from "./pages/BlogDetails";
import CreateBlog from "./pages/CreateBlog";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import DashboardLayout from "./layouts/DashboardLayout";
import ManageBlogs from "./pages/ManageBlogs";
import EditBlog from "./pages/EditBlog";
import ManageComments from "./pages/ManageComments";
import UserDashboard from "./pages/UserDashboard";
import UserDashboardLayout from "./layouts/UserDashboardLayout";
import MyBlogs from "./pages/user/MyBlogs";
import MyComments from "./pages/user/MyComments";
import UserBlog from "./pages/user/UserBlogs";

function App() {


  return (
    <>
      <div>
        <Routes>
          <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="blog" element={<Blog />} />
        <Route path="/blog/:id" element={<BlogDetails />} />
        </Route>
        <Route path="/create-blog" element={<CreateBlog />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
         {/* Dashboard */}
  <Route path="/dashboard" element={<DashboardLayout />}>
    <Route index element={<Dashboard />} />
    <Route path="blogs" element={<ManageBlogs />} />
    <Route path="add-blog" element={<CreateBlog />} />
    <Route path="edit-blog/:id" element={<EditBlog />} />
    <Route path="comments" element={<ManageComments />} /> 
   
  </Route>
 <Route path="/user-dashboard" element={<UserDashboardLayout />}>
  <Route index element={<UserDashboard />} />
  <Route path="all-blogs" element={<UserBlog />} />
  <Route path="blogs" element={<MyBlogs />} />
  <Route path="comments" element={<MyComments />} />
  <Route path="create-blog" element={<CreateBlog />} />
  <Route path="edit-blog/:id" element={<EditBlog />} />
</Route>
        </Routes>
      </div>
    </>
  )
}

export default App
