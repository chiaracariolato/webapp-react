import { Link } from "react-router-dom";

const Header = () => {
    return (
        <nav className="navbar bg-body-tertiary mb-4">
            <div>
                <Link to="/">Films</Link>
            </div>
        </nav>
    );
}

export default Header;