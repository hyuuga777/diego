/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import AdminLayout from "./components/AdminLayout";

// Public Pages
import Home from "./pages/Home";
import SearchResults from "./pages/SearchResults";
import ArticleDetail from "./pages/ArticleDetail";

// Admin Pages
import Login from "./pages/admin/Login";
import Dashboard from "./pages/admin/Dashboard";
import Posts from "./pages/admin/Posts";
import Settings from "./pages/admin/Settings";

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="search" element={<SearchResults />} />
          <Route path="article/:id" element={<ArticleDetail />} />
        </Route>

        {/* Admin Login (No Layout) */}
        <Route path="/admin/login" element={<Login />} />

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="posts" element={<Posts />} />
          <Route path="settings" element={<Settings />} />
          {/* Placeholders for other admin routes */}
          <Route
            path="posts/new"
            element={
              <div className="p-8">
                <h1 className="text-2xl font-bold">Novo Artigo (Em breve)</h1>
              </div>
            }
          />
          <Route
            path="videos"
            element={
              <div className="p-8">
                <h1 className="text-2xl font-bold">Vídeos (Em breve)</h1>
              </div>
            }
          />
          <Route
            path="categories"
            element={
              <div className="p-8">
                <h1 className="text-2xl font-bold">Categorias (Em breve)</h1>
              </div>
            }
          />
          <Route
            path="users"
            element={
              <div className="p-8">
                <h1 className="text-2xl font-bold">Usuários (Em breve)</h1>
              </div>
            }
          />
        </Route>
      </Routes>
    </Router>
  );
}
