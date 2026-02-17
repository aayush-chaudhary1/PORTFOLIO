import { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    return (
        <nav className="navbar">
            <div className="navbar-content">
                <a href="#" className="logo">AAYUSH</a>

                <div className="nav-links">
                    <a href="#about" className="nav-link">About</a>
                    <a href="#skills" className="nav-link">Skills</a>
                    <a href="#projects" className="nav-link">Projects</a>
                    <a href="#contact" className="nav-link contact-btn">Contact</a>
                </div>

                <button className="mobile-menu-btn" onClick={toggleMenu} aria-label="Toggle menu">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        {isOpen ? (
                            <path d="M18 6L6 18M6 6l12 12" />
                        ) : (
                            <path d="M3 12h18M3 6h18M3 18h18" />
                        )}
                    </svg>
                </button>
            </div>

            {isOpen && (
                <div className="mobile-nav">
                    <a href="#about" className="mobile-nav-link" onClick={toggleMenu}>About</a>
                    <a href="#skills" className="mobile-nav-link" onClick={toggleMenu}>Skills</a>
                    <a href="#projects" className="mobile-nav-link" onClick={toggleMenu}>Projects</a>
                    <a href="#contact" className="mobile-nav-link" onClick={toggleMenu}>Contact</a>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
