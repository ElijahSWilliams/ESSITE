import "./Header.css";
import resourceButton from "../assets/Button.png"; 
import headerImage from "../assets/Parent and child at the table.png";
type HeaderProps = {};

export default function Header({ }: HeaderProps) {
    return (
        <div className="header" id="home">
            {/* <img src="/vite.svg" className="logo" alt="Vite logo" /> */}
            <div className="header__top">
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

            <div className="header__content">
            <div className="header__main-text">Helping You Navigate Your Child's Educational Journey.  
                <h1 className="header__main-heading">Understanding special education shouldn't feel overwhelming. Get the knowledge, resources, and guidance you need to advocate confidently for your child.
</h1>
                <button className="header__main-button" onClick={() => alert('Explore Resources clicked!')}>
                    <img src={resourceButton} alt="Explore Resources"  />
                </button>
            </div> 
            {/* Header Image */}
            <img src={headerImage} alt="Parent and child at table" className="header__image" />
            </div>
        </div>
    );
}