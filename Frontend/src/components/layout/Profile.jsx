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
              Log Out
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default Profile;
