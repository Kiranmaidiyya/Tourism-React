import { Link } from "react-router-dom";

export default function Navbar({ user, setUser }) {
  const handleLogout = () => setUser(null);

  return (
    <nav className="bg-white shadow-custom sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link
          className="text-2xl font-bold text-primary flex items-center gap-2 hover:opacity-90 transition-opacity"
          to="/"
        >
          DREAM TRAVEL
        </Link>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-8">
          <div className="flex gap-6">
            <Link to="/" className="text-gray-600 font-medium hover:text-primary transition-colors">Home</Link>
            <Link to="/places" className="text-gray-600 font-medium hover:text-primary transition-colors">Places</Link>
            <Link to="/tickets" className="text-gray-600 font-medium hover:text-primary transition-colors">My Tickets</Link>
            <Link to="/credits" className="text-gray-600 font-medium hover:text-primary transition-colors">Credits</Link>
          </div>

          <div className="flex items-center gap-4">
            {user ? (
              <>
                <span className="text-gray-700 font-medium">Hi, {user.name}</span>
                <button
                  className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-full text-sm font-semibold transition-colors"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="bg-primary hover:bg-primary-hover text-white px-6 py-2 rounded-full text-sm font-semibold transition-all hover:shadow-lg"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}