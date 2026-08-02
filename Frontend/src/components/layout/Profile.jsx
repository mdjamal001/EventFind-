import {
  CircleUserIcon,
  LogOutIcon,
  User2Icon,
  XIcon,
  Sun,
  Moon,
} from "lucide-react";
import React, { useContext, useState } from "react";
import { useAuth } from "../../contexts/AuthContext";
import { ThemeContext } from "../../contexts/ThemeContext";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const [open, setOpen] = useState(false);
  const username = localStorage.name;
  const { logout } = useAuth();
  const { toggleTheme } = useContext(ThemeContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="relative">
      <CircleUserIcon
        size={35}
        className="text-(--fg) hover:cursor-pointer hover:opacity-75 active:opacity-85"
        onClick={() => setOpen(!open)}
      />
      {open && (
        <div className="absolute right-0 top-12 p-6 w-52 rounded-2xl bg-white border border-zinc-200 shadow-2xl flex flex-col items-center z-50">
          <XIcon
            className="absolute top-3 right-3 text-zinc-400 hover:text-zinc-700 hover:cursor-pointer"
            onClick={() => setOpen(false)}
            size={18}
          />
          <div className="h-14 w-14 rounded-full bg-violet-100 text-violet-700 flex items-center justify-center font-bold text-2xl mb-2">
            {username ? username.charAt(0).toUpperCase() : "U"}
          </div>
          <p className="font-bold text-zinc-900 text-base">{username}</p>

          <ul className="w-full mt-4 space-y-2">
            <li
              className="flex items-center text-sm font-medium text-zinc-700 hover:text-violet-600 hover:bg-violet-50 p-2 rounded-xl cursor-pointer transition"
              onClick={() => {
                setOpen(false);
                navigate(`/u/${username}`);
              }}
            >
              <User2Icon size={18} className="mr-2 text-violet-600" />
              Profile
            </li>
            <li
              className="flex items-center text-sm font-medium text-zinc-700 hover:text-violet-600 hover:bg-violet-50 p-2 rounded-xl cursor-pointer transition"
              onClick={toggleTheme}
            >
              <Sun size={18} className="mr-2 text-amber-500" />
              Toggle Theme
            </li>
            <li
              className="flex items-center text-sm font-semibold text-red-600 hover:bg-red-50 p-2 rounded-xl cursor-pointer transition border-t border-zinc-100 pt-3"
              onClick={handleLogout}
            >
              <LogOutIcon size={18} className="mr-2 text-red-600" />
              Log Out
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default Profile;
