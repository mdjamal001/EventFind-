import Select from "react-dropdown-select";
import Mbody from "../components/home/Mbody";
import { useContext, useEffect } from "react";
import { ThemeContext } from "../contexts/ThemeContext";
import { useLocation } from "react-router-dom";
const HomePage = () => {
  const location = useLocation();
  const refresh = location.state?.refresh || "";
  const selectedCity = location.state?.selectedCity || "All Locations";

  return (
    <div className="w-full min-h-screen bg-gradient-to-b from-purple-50/30 via-white to-blue-50/20">
      <Mbody refresh={refresh} selectedCity={selectedCity} />
    </div>
  );
};

export default HomePage;
