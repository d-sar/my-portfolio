import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="nav-container">
                <Link to="/" className="logo"><span className="bracket">&lt;</span>dev<span className="bracket">/&gt;</span></Link>
                <ul className="nav-menu">
                    <li><Link to="/"><span className="nav-dot">.</span>home()</Link></li>
                    <li><Link to="/about"><span className="nav-dot">.</span>about()</Link></li>
                    <li><Link to="/projects"><span className="nav-dot">.</span>projects()</Link></li>
                    <li><Link to="/contact"><span className="nav-dot">.</span>contact()</Link></li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
