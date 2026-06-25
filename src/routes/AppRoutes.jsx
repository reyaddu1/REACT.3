import { Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import AdminLayout from "../layouts/AdminLayout";
import Home from "../pages/Home";
import Posts from "../pages/Posts";
import Dashboard from "../admin/pages/Dashboard";
import AdminPosts from "../admin/pages/AdminPosts";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="posts" element={<Posts />} />
      </Route>
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="posts" element={<AdminPosts />} />
      </Route>
    </Routes>
  );
};
export default AppRoutes;
