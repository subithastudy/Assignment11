import { Link, NavLink } from "react-router-dom";
import closeNavbar from "../utils/closeNavbar";

const Navbar = () => {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">

            <div className="container">

                {/* Logo */}
                <Link
                    to="/"
                    className="navbar-brand fw-bold fs-3 text-warning"
                    onClick={closeNavbar}
                >
                    Techie Hunt
                </Link>

                {/* Hamburger menu */}
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* Collapsible menus */}
                <div
                    className="collapse navbar-collapse"
                    id="navbarNav"
                >
                    <div className="navbar-nav ms-auto">

                        <NavLink
                            to="/"
                            className="nav-link"
                            onClick={closeNavbar}
                        >
                            Home
                        </NavLink>

                        <NavLink
                            to="/about"
                            className="nav-link"
                            onClick={closeNavbar}
                        >
                            About
                        </NavLink>

                        <NavLink
                            to="/users"
                            className="nav-link"
                            onClick={closeNavbar}
                        >
                            Users
                        </NavLink>

                    </div>
                </div>

            </div>

        </nav>
    );
};

export default Navbar;