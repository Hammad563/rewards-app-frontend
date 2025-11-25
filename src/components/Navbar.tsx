import { Link, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { logout } from "../redux/actions/authActions";

export default function Navbar() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user } = useAppSelector((state) => state.auth);

  const onLogout = () => {
    dispatch(logout());
    navigate("/login");
  }

  return (
    <nav className="flex items-center justify-between px-6 py-3 border-b bg-white">
      <div className="flex items-center gap-8">
        <Link to="/" className="font-semibold text-lg">
          Rewards App
        </Link>

        <div className="flex items-center gap-6">
          <Link to="/dashboard" className="text-sm font-medium text-gray-700 hover:text-gray-900">
            Dashboard
          </Link>

          <Link to="/rewards" className="text-sm font-medium text-gray-700 hover:text-gray-900">
            Rewards
          </Link>
        </div>
      </div>

      {/* Right: User + Logout */}
      <div className="flex items-center gap-3">
        <span className="text-sm text-gray-700">
          {user?.name}
        </span>

        <button
          onClick={onLogout}
          className="px-3 py-1 rounded bg-gray-900 text-white text-sm"
        >
          Logout
        </button>
      </div>
    </nav>
  )
}