import { Outlet, useLocation } from "react-router-dom";
import NavBar from "./components/layout/NavBar";
import Footer from "./components/layout/Footer";
import SideBar from "./components/layout/SideBar";
import AIChatWidget from "./components/common/AIChatWidget";
import { useContext, useEffect, useState } from "react";

import { usePage } from "./contexts/PageContext";
import { ThemeContext } from "./contexts/ThemeContext";

const Layout = () => {
  const location = useLocation();
  const { setCurrentPage } = usePage();
  const { Mtheme } = useContext(ThemeContext);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  useEffect(() => {
    const path = location.pathname;
    let name = "";
    if (path === "/") name = "Home";
    else if (path.startsWith("/event")) name = "Event";
    else if (path === "/history") name = "History";
    else if (path === "/hostnew") name = "Host Event";
    else if (path === "/myevents") name = "MyEvents";
    setCurrentPage(name);
    setIsMobileSidebarOpen(false);
  }, [location.pathname, setCurrentPage]);

  return (
    <main className="pt-16 w-full bg-(--bg) text-(--fg)">
      <NavBar onToggleSidebar={() => setIsMobileSidebarOpen((prev) => !prev)} />
      <div className="flex justify-between">
        <SideBar isOpen={isMobileSidebarOpen} onClose={() => setIsMobileSidebarOpen(false)} />
        <div className="flex-1 ml-0 md:ml-56 min-h-[calc(100vh-4rem)] w-full md:w-[calc(100%-14rem)] transition-all duration-300 overflow-x-hidden">
          <Outlet />
        </div>

      </div>
      <AIChatWidget />
      <Footer />
    </main>

  );
};

export default Layout;
