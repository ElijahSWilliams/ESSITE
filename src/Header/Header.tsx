import "./Header.css";

type HeaderProps = {};

export default function Header({ }: HeaderProps) {
    return (
        <div className="header">
            {/* <img src="/vite.svg" className="logo" alt="Vite logo" /> */}
            <h1 className="header__title">Parent Partner Pro</h1>

            {/* Navbar Here */}
            <nav className="header__nav">
                <ul className="header__nav-list">
                    <li className="header__nav-item"><a href="#home" className="header__nav-link">Home</a></li>
                    <li className="header__nav-item"><a href="#about" className="header__nav-link">About</a></li>
                    <li className="header__nav-item"><a href="#services" className="header__nav-link">Services</a></li>
                    <li className="header__nav-item"><a href="#contact" className="header__nav-link">Contact</a></li>
                </ul>
            </nav>
        </div>
    );
}