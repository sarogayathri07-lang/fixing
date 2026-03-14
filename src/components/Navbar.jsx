import { NavLink, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../services/firebase";
import { useAuth } from "../auth/AuthContext";

export default function Navbar() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const linkClass =
    "px-3 py-2 rounded hover:bg-green-700 transition";

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login", { replace: true });
  };

  return (
    <nav className="bg-green-600 text-white">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        
        <h1 className="text-lg font-bold">
          Diet Tracker
        </h1>

        <div className="flex gap-4 items-center">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? `${linkClass} bg-green-800`
                : linkClass
            }
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/add-meal"
            className={({ isActive }) =>
              isActive
                ? `${linkClass} bg-green-800`
                : linkClass
            }
          >
            Add Meal
          </NavLink>

          <NavLink
            to="/diet-suggestions"
            className={({ isActive }) =>
              isActive
                ? `${linkClass} bg-green-800`
                : linkClass
            }
          >
            Diet Suggestions
          </NavLink>

          <NavLink
            to="/history"
            className={({ isActive }) =>
              isActive
                ? `${linkClass} bg-green-800`
                : linkClass
            }
          >
            History
          </NavLink>

          <div className="h-6 w-px bg-green-400/70 mx-1" />

          <span className="text-sm text-white/90 hidden sm:inline">
            {user?.displayName || user?.email}
          </span>

          <button
            onClick={handleLogout}
            className="px-3 py-2 rounded bg-green-800 hover:bg-green-900 transition"
            type="button"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
