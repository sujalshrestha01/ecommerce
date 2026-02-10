import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const auth = useContext(AuthContext);

  if (!auth) return null; // prevents crash if context is missing

  const { user, logout } = auth;

  return (
    <nav className="p-4 bg-black text-white flex justify-between items-center  w-full">
      <Link to="/" className="font-bold text-lg">MyShop</Link>
      <div className="space-x-4 flex items-center">
        <Link to="/">Home</Link>
        <Link to="/cart">Cart</Link>

        {user ? (
          <>
            {user.role === "admin" && (
              <Link to="/admin" className="text-yellow-300">Admin</Link>
            )}
            <button
              onClick={logout}
              className="bg-red-600 px-2 py-1 rounded hover:bg-red-700"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="text-blue-400">Login</Link>
            <Link to="/signup" className="text-green-400">Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
