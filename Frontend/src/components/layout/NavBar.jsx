import { CircleUserRound, MapPin, Moon, Search, Sun, ChevronDown, Menu } from "lucide-react";
import { useContext, useState } from "react";
import { ThemeContext } from "../../contexts/ThemeContext";
import { useAuth } from "../../contexts/AuthContext";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Profile from "./Profile";

const NavBar = ({ className = "", onToggleSidebar }) => {
  const redirectPath = useLocation().pathname; // To redirect back to this location after signup/login
  const { user } = useAuth();
  const [query, setQuery] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("All Locations");
  const { toggleTheme } = useContext(ThemeContext);
  const [themeName, changeThemeName] = useState("light");
  const [iconName, changeIconName] = useState(<Sun />);
  const navigate = useNavigate();

  const changeTheme = () => {
    toggleTheme();
    changeThemeName(themeName === "light" ? "dark" : "light");
    changeIconName(themeName === "light" ? <Moon /> : <Sun />);
  };
  return (
    <div
      id="bar"
      className={`fixed top-0 left-0 w-full z-999 ${className} bg-(--bg)`}
    >
      <div
        id="MainBar"
        className="flex items-center w-19/20 h-20 ml-auto mr-auto border-b-gray-300 border-b"
      >
        <div className="flex items-center">
          <button
            onClick={onToggleSidebar}
            className="md:hidden p-2 mr-2 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-xl transition cursor-pointer"
            aria-label="Toggle menu"
          >
            <Menu size={24} />
          </button>
          <img
            src="/eventlogo.png"
            alt="EventFind logo"
            className="hidden md:block h-12 w-auto object-contain"
          />
        </div>

        <div
          id="searchBox"
          className="flex pl-4 mx-22 items-center flex-1 md:w-6/10 rounded-xl h-10 ml-2 md:ml-8 justify-between bg-(--secondaryColor)/50"
        >

          <input
            type="text"
            placeholder="Search"
            className="w-full border-0 bg-transparent focus:ring-0 text-(--fg) placeholder-(--fg)"
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                if (redirectPath !== "/history")
                  navigate("/", { state: { refresh: query } });
                else navigate("/history", { state: { refresh: query } });
              }
            }}
          />
          <Search
            className="mr-8 cursor-pointer"
            size={25}
            onClick={() => {
              if (redirectPath !== "/history")
                navigate("/", { state: { refresh: query } });
              else navigate("/history", { state: { refresh: query } });
            }}
          />
        </div>
        <div className="hidden md:flex items-center gap-2 ml-auto">
          {/* COMPACT LOCATION DROPDOWN */}
          <div className="relative flex items-center gap-1 px-2.5 py-1 rounded-lg bg-(--secondaryColor)/40 hover:bg-(--secondaryColor)/70 transition border border-gray-200 focus-within:ring-0 focus-within:outline-none">
            <MapPin size={15} className="text-(--accentColor) shrink-0" />
            <select
              value={selectedLocation}
              onChange={(e) => {
                const city = e.target.value;
                setSelectedLocation(city);
                if (redirectPath !== "/history")
                  navigate("/", { state: { refresh: query, selectedCity: city } });
                else
                  navigate("/history", { state: { refresh: query, selectedCity: city } });
              }}
              className="bg-transparent border-0 text-xs font-semibold text-(--fg) outline-none focus:outline-none focus:ring-0 focus:border-none cursor-pointer appearance-none pr-4"
            >
              <option value="All Locations" className="text-black bg-white">All Locations</option>
              <option value="Hyderabad" className="text-black bg-white">Hyderabad</option>
              <option value="Mumbai" className="text-black bg-white">Mumbai</option>
              <option value="Bengaluru" className="text-black bg-white">Bengaluru</option>
              <option value="New Delhi" className="text-black bg-white">New Delhi</option>
              <option value="Chennai" className="text-black bg-white">Chennai</option>
              <option value="Kolkata" className="text-black bg-white">Kolkata</option>
            </select>
            <ChevronDown size={13} className="absolute right-1.5 text-(--accentColor) pointer-events-none" />
          </div>

          <div>
            {user ? (
              <Profile />
            ) : (
              <Link to={"login"} state={{ redirectPath }}>
                <span className="bg-(--primaryColor) p-1.5 px-3 text-xs text-white rounded-md hover:opacity-75 active:opacity-85 font-semibold">
                  Log In
                </span>
              </Link>
            )}
          </div>
        </div>


      </div>
    </div>
  );
};

export default NavBar;
