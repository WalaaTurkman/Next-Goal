import "./img.css";
import { Link } from 'react-router-dom';

const Logo = () => {
    return (
        <Link to="/" aria-label="Go to Homepage">
            <h2 dir="ltr" className="logo">
                <span>N</span>ext<span>G</span>oal
            </h2>
        </Link>
    );
};

export default Logo;
