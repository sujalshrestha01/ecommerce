import { Link } from "react-router-dom";
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { ShoppingCart, User, LogOut, Menu, X } from "lucide-react";

const Navbar = () => {
  const auth = useContext(AuthContext);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  if (!auth) return null;

  const { user, logout } = auth;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-zinc-700 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 bg-gray-300 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110">
            <span className="text-black font-black text-3xl tracking-tighter">C</span>
          </div>
          <span className="font-bold text-3xl tracking-[-1px] text-gray-300">Cartify</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link to="/" className="hover:text-gray-500 transition-colors text-gray-300">Home</Link>
          <Link to="/cart" className="hover:text-white/70 transition-colors flex items-center gap-1 text-gray-300">
            Cart
            <ShoppingCart size={18} />
          </Link>

          {user ? (
            <>
              {user.role === "admin" && (
                <Link 
                  to="/admin" 
                  className="text-yellow-400 hover:text-yellow-300 transition-colors font-medium"
                >
                  Admin Panel
                </Link>
              )}
            </>
          ) : null}
        </div>

        {/* Right Side - Auth + Actions */}
        <div className="hidden md:flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm">
                <User size={18} className="text-zinc-400" />
                <span className="text-white/80">{user.name || user.email?.split('@')[0]}</span>
              </div>

              <button
                onClick={logout}
                className="flex items-center gap-2 bg-white hover:bg-blacktext-red-500 px-5 py-2.5 rounded-2xl text-sm font-medium transition-all active:scale-95"
              >
                <LogOut size={16} />
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                to="/login"
                className="px-6 py-2.5 text-sm font-medium hover:bg-white/10 rounded-2xl transition-all"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="bg-white text-black px-6 py-2.5 text-sm font-semibold rounded-2xl hover:bg-zinc-200 transition-all active:scale-95"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-3 hover:bg-white/10 rounded-2xl transition-colors"
        >
          {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-zinc-700 px-6 py-8">
          <div className="flex flex-col gap-6 text-lg">
            <Link to="/" onClick={() => setIsMenuOpen(false)} className="hover:text-white/70">Home</Link>
            <Link to="/cart" onClick={() => setIsMenuOpen(false)} className="hover:text-white/70 flex items-center gap-2">
              Cart <ShoppingCart size={20} />
            </Link>

            {user && user.role === "admin" && (
              <Link 
                to="/admin" 
                onClick={() => setIsMenuOpen(false)}
                className="text-yellow-400 hover:text-yellow-300"
              >
                Admin Panel
              </Link>
            )}

            {user ? (
              <button
                onClick={() => {
                  logout();
                  setIsMenuOpen(false);
                }}
                className="flex items-center gap-3 text-red-500 text-left mt-4"
              >
                <LogOut size={20} />
                Logout
              </button>
            ) : (
              <div className="flex flex-col gap-4 mt-6">
                <Link 
                  to="/login" 
                  onClick={() => setIsMenuOpen(false)}
                  className="text-center py-3 border border-white/20 rounded-2xl hover:bg-white/5"
                >
                  Login
                </Link>
                <Link 
                  to="/signup" 
                  onClick={() => setIsMenuOpen(false)}
                  className="text-center py-3 bg-white text-black font-semibold rounded-2xl hover:bg-zinc-200"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;