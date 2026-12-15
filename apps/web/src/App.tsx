import { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import ChatPage from "./features/chat/ChatPage";
import Orb from "./components/Orb";
import Orb from "./components/Orb";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Register from "./pages/Register";

import ProtectedRoute from "./app/ProtectedRoute";
import PublicRoute from "./app/PublicRoute";
import ProtectedRoute from "./app/ProtectedRoute";
import PublicRoute from "./app/PublicRoute";

function DashboardLayout() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("teamdesk-theme");
    return saved
      ? saved === "dark"
      : window.matchMedia("(prefers-color-scheme: dark)").matches;
    return saved
      ? saved === "dark"
      : window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  const [mobileMenu, setMobileMenu] = useState(false);
  const [activePage, setActivePage] = useState("Dashboard");

  const [mobileMenu, setMobileMenu] = useState(false);
  const [activePage, setActivePage] = useState("Dashboard");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("teamdesk-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const toggleTheme = () => {
    setDarkMode((current) => !current);
  };

  const handleNavigate = (page: string) => {
    const normalized = page.trim().toLowerCase();

    if (normalized === "ai assistant" || normalized === "assistant") {
      setActivePage("AI Assistant");
      return;
    }

    if (normalized === "dashboard" || normalized === "overview") {
      setActivePage("Dashboard");
      return;
    }

    setActivePage(page);
    setDarkMode((current) => !current);
  };

  const handleNavigate = (page: string) => {
    const normalized = page.trim().toLowerCase();

    if (normalized === "ai assistant" || normalized === "assistant") {
      setActivePage("AI Assistant");
      return;
    }

    if (normalized === "dashboard" || normalized === "overview") {
      setActivePage("Dashboard");
      return;
    }

    setActivePage(page);
  };

  return (
    <div className="ambient-bg relative min-h-screen overflow-x-clip bg-background text-foreground">
    <div className="ambient-bg relative min-h-screen overflow-x-clip bg-background text-foreground">
      <Sidebar
        activePage={activePage}
        setActivePage={handleNavigate}
        setActivePage={handleNavigate}
        mobileMenu={mobileMenu}
        setMobileMenu={setMobileMenu}
      />

      <div className="relative z-10 flex min-h-screen flex-col lg:pl-[288px]">
      <div className="relative z-10 flex min-h-screen flex-col lg:pl-[288px]">
        <Header
          darkMode={darkMode}
          toggleTheme={toggleTheme}
          setMobileMenu={setMobileMenu}
        />

        <main className="relative flex-1">
          {/* Centered Full Orb */}
          <div className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center lg:pl-[288px]">
            <div className="aspect-square w-[min(360px,72vw)] sm:w-[min(420px,60vw)]">
              <Orb
                colors={["#9c43fe", "#4cc2e9", "#101499"]}
                backgroundColor={darkMode ? "#070913" : "#fafbff"}
                size={0.68}
                hoverIntensity={1}
                trail={1}
                rotateOnHover
                followCursor={false}
              />
            </div>
          </div>

          <div className="relative z-10">
            {activePage === "AI Assistant" ? (
              <ChatPage />
            ) : (
              <Dashboard
                onOpenAssistant={() => setActivePage("AI Assistant")}
                onNavigate={handleNavigate}
              />
            )}
          </div>
        </main>
      </div>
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