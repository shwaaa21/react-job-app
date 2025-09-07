import { NavLink } from 'react-router-dom';
import logo from '../assets/logo.png';

const Navbar = () => {
    const linkClass = ({ isActive }) => isActive ? 'link-styles_active' : 'link-styles';

    return (
        <nav>
            <div className="container">
                <div className="nav-inner">
                    <div className="logo-container">
                        <NavLink className="logo link-styles" to="/">
                            <img src={logo} alt="React Jobs" />
                            <span>React Jobs</span>
                        </NavLink>
                        <div className="nav-links">
                            <div className="nav-links-inner">
                                <NavLink className={linkClass} to="/">Home</NavLink>
                                <NavLink className={linkClass} to="/jobs">Jobs</NavLink>
                                <NavLink className={linkClass} to="/add-job">Add Job</NavLink>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Navbar