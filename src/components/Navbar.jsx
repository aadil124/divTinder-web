import { useDispatch, useSelector } from "react-redux";
import { removeUser } from "../store/userSlice";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const user = useSelector((state) => state.user); // Access user data from Redux store
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogout = () => {
    // Implement logout logic here
    dispatch(removeUser()); // Dispatch the removeUser action to clear user data from Redux store
    navigate("/login"); // Navigate to the login page after logout
  };
  return (
    <div className="navbar bg-neutral shadow-sm">
      <div className="flex-1">
        <a className="btn btn-white text-xl">daisyUI</a>
      </div>

      {user && (
        <div className="flex gap-2">
          <p className="text-white text-xs font-bold mr-4 flex items-center">
            Welcome, {user?.firstName}
          </p>
          <div className="dropdown dropdown-end">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle avatar"
            >
              <div className="w-10 rounded-full">
                <img
                  alt="user-avatar"
                  src={
                    user?.photoUrl ||
                    "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                  }
                />
              </div>
            </div>
            <ul
              tabIndex={-1}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <li>
                <a className="justify-between">
                  Profile
                  <span className="badge">New</span>
                </a>
              </li>
              <li>
                <a>Settings</a>
              </li>
              <li>
                <a onClick={handleLogout}>Logout</a>
              </li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
