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


export default NavBar;
