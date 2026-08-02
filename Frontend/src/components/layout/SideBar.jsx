import React, { useContext, useState } from "react";
import { usePage } from "../../contexts/PageContext";
import { ThemeContext } from "../../contexts/ThemeContext";
import { useAuth } from "../../contexts/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import { Home, CirclePlus, CalendarDays, History, X, Sun, Moon, User, MapPin } from "lucide-react";

function SideBar({ isOpen = false, onClose }) {
  const { currentPage } = usePage();
  const { toggleTheme } = useContext(ThemeContext);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [selectedLocation, setSelectedLocation] = useState("All Locations");

  const options = [
    { name: "Home", icon: Home, path: "/" },
    { name: "Host Event", icon: CirclePlus, path: "/hostnew" },
    { name: "MyEvents", icon: CalendarDays, path: "/myevents" },
    { name: "History", icon: History, path: "/history" },
  ];

  return (
    <>
      {/* DESKTOP SIDEBAR (Visible on md and larger) */}
      <aside className="hidden md:block fixed top-16 left-0 h-[calc(100vh-4rem)] w-56 p-4 bg-white/80 backdrop-blur-xl border-r border-zinc-200/80 shadow-xs z-40">
        <ul className="space-y-2 mt-2">
          {options.map((option) => {
            const IconComponent = option.icon;
            const isActive = currentPage === option.name;
            return (
              <li key={option.name}>
                <Link
                  to={option.path}
                  className={`px-4 py-3 flex items-center gap-3 rounded-2xl text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-md shadow-violet-500/20 scale-[1.02]"
                      : "text-zinc-700 hover:text-violet-700 hover:bg-violet-50/80"
                  }`}
                >
                  <IconComponent className={`h-5 w-5 ${isActive ? "text-white" : "text-zinc-500"}`} />
                  <span>{option.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </aside>

      {/* MOBILE TOGGLEABLE SIDEBAR (Visible on smaller widths when isOpen) */}
      {isOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          {/* BACKDROP OVERLAY */}
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
            onClick={onClose}
          />

          {/* SLIDE-OUT DRAWER PANEL */}
          <div className="fixed top-0 left-0 h-full w-72 bg-white dark:bg-zinc-900 p-5 shadow-2xl z-50 flex flex-col justify-between overflow-y-auto animate-in slide-in-from-left duration-200">
            <div>
              {/* MOBILE HEADER */}
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-zinc-100 dark:border-zinc-800">
                <div className="flex items-center gap-2">
                  <img src="/eventlogo.png" alt="EventFind Logo" className="h-10 w-auto object-contain" />
                </div>

                <button
                  onClick={onClose}
                  className="p-2 rounded-xl text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition cursor-pointer"
                  aria-label="Close Sidebar"
                >
                  <X size={20} />
                </button>
              </div>

              {/* NAVIGATION LINKS */}
              <ul className="space-y-2 mb-6">
                {options.map((option) => {
                  const IconComponent = option.icon;
                  const isActive = currentPage === option.name;
                  return (
                    <li key={option.name}>
                      <Link
                        to={option.path}
                        onClick={onClose}
                        className={`px-4 py-3 flex items-center gap-3 rounded-2xl text-sm font-semibold transition-all duration-200 ${
                          isActive
                            ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-md shadow-violet-500/20"
                            : "text-zinc-700 dark:text-zinc-200 hover:text-violet-700 hover:bg-violet-50/80"
                        }`}
                      >
                        <IconComponent className={`h-5 w-5 ${isActive ? "text-white" : "text-zinc-500"}`} />
                        <span>{option.name}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>

              {/* MOBILE LOCATION & PREFERENCES */}
              <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 space-y-4">
                <p className="text-xs font-bold uppercase text-zinc-400 tracking-wider">Location & Settings</p>
                
                {/* LOCATION CHOICES */}
                <div className="space-y-1">
                  <label className="text-xs font-medium text-zinc-500 flex items-center gap-1">
                    <MapPin size={14} className="text-violet-600" /> Location Filter
                  </label>
                  <select
                    value={selectedLocation}
                    onChange={(e) => {
                      const city = e.target.value;
                      setSelectedLocation(city);
                      navigate("/", { state: { selectedCity: city } });
                      onClose();
                    }}
                    className="w-full px-3 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-semibold text-zinc-800 dark:text-zinc-200 outline-none cursor-pointer"
                  >
                    <option value="All Locations">🌐 All Locations</option>
                    <option value="Hyderabad">📍 Hyderabad</option>
                    <option value="Mumbai">📍 Mumbai</option>
                    <option value="Bengaluru">📍 Bengaluru</option>
                    <option value="New Delhi">📍 New Delhi</option>
                    <option value="Chennai">📍 Chennai</option>
                    <option value="Kolkata">📍 Kolkata</option>
                  </select>
                </div>

                {/* THEME TOGGLE */}
                <button
                  onClick={() => {
                    toggleTheme();
                  }}
                  className="w-full px-3.5 py-2.5 flex items-center justify-between rounded-xl bg-zinc-50 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 text-xs font-semibold hover:bg-zinc-100 transition"
                >
                  <span className="flex items-center gap-2">
                    <Sun size={16} className="text-amber-500" /> Theme Mode
                  </span>
                  <span className="text-[10px] uppercase font-bold text-violet-600">Switch</span>
                </button>

                {/* USER PROFILE / AUTH */}
                {user ? (
                  <div className="p-3 rounded-xl bg-violet-50 dark:bg-zinc-800 flex items-center justify-between">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="h-8 w-8 rounded-full bg-violet-600 text-white flex items-center justify-center text-xs font-bold shrink-0">
                        {user.charAt(0).toUpperCase()}
                      </div>
                      <span className="text-xs font-bold text-zinc-800 dark:text-white truncate">{user}</span>
                    </div>
                    {logout && (
                      <button
                        onClick={() => {
                          logout();
                          onClose();
                        }}
                        className="text-xs text-red-600 font-semibold hover:underline"
                      >
                        Logout
                      </button>
                    )}
                  </div>
                ) : (
                  <Link
                    to="/login"
                    onClick={onClose}
                    className="w-full px-4 py-2.5 flex items-center justify-center gap-2 rounded-xl bg-violet-600 text-white text-xs font-bold shadow-xs hover:bg-violet-700 transition"
                  >
                    <User size={16} /> Log In
                  </Link>
                )}
              </div>
            </div>

            <p className="text-xs text-center text-zinc-400 font-medium pt-6">
              EventFind © 2026
            </p>
          </div>
        </div>
      )}
    </>
  );
}

export default SideBar;
