
import { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import ChatPage from "./features/chat/ChatPage";

import Login from "./pages/Login.js";
import Register from "./pages/Register.js";

import ProtectedRoute from "./app/ProtectedRoute.js";
import PublicRoute from "./app/PublicRoute.js";

function DashboardLayout() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("teamdesk-theme");
    return saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("teamdesk-theme", darkMode ? "dark" : "light");
  }, [darkMode]);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [activePage, setActivePage] = useState("Dashboard");

  const toggleTheme = () => {
    setDarkMode((current) => {
      const next = !current;
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        mobileMenu={mobileMenu}
        setMobileMenu={setMobileMenu}
      />

      <main className="min-h-screen lg:pl-[288px]">
        <Header
          darkMode={darkMode}
          toggleTheme={toggleTheme}
          setMobileMenu={setMobileMenu}
        />

        {activePage === "Dashboard" ? (
          <Dashboard onOpenAssistant={() => setActivePage("AI Assistant")} />
        ) : activePage === "AI Assistant" ? (
          <ChatPage />
        ) : (
          <Dashboard />
        )}
      </main>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route
        path="/login"
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        }
      />

      <Route
        path="/register"
        element={
          <PublicRoute>
            <Register />
          </PublicRoute>
        }
      />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      />

      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
