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

export default Layout;
