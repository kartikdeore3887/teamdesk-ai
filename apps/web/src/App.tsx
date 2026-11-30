
import { useState } from "react";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import ChatPage from "./features/chat/ChatPage";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [activePage, setActivePage] = useState("Dashboard");

  const toggleTheme = () => {
    setDarkMode((current) => {
      const next = !current;
      document.documentElement.classList.toggle("dark", next);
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

      <main className="min-h-screen lg:pl-[270px]">
        <Header
          darkMode={darkMode}
          toggleTheme={toggleTheme}
          setMobileMenu={setMobileMenu}
        />

        {/* Dynamic Page Rendering */}
       {activePage === "Dashboard" ? (
  <Dashboard />
) : activePage === "AI Assistant" ? (
  <ChatPage />
) : (
  <Dashboard />
)}
      </main>
    </div>
  );
}

export default App;
