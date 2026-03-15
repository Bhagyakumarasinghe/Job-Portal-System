import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="brand">
          Job Portal
        </Link>

        <nav className="nav-links">
          <NavLink to="/jobs">Jobs</NavLink>
          {isAuthenticated && user?.role === "jobseeker" && <NavLink to="/applications">Applications</NavLink>}
          {isAuthenticated && user?.role === "recruiter" && <NavLink to="/recruiter">Recruiter Dashboard</NavLink>}
          {isAuthenticated && user?.role === "admin" && <NavLink to="/admin">Admin Dashboard</NavLink>}
        </nav>

        <div className="auth-actions">
          {isAuthenticated ? (
            <>
              <span className="user-badge">
                {user?.name} ({user?.role})
              </span>
              <button type="button" onClick={logout} className="btn btn-outline">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline">
                Login
              </Link>
              <Link to="/register" className="btn btn-primary">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
