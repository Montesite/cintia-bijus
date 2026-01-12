import { Link } from "react-router-dom";
import logo from "@/assets/logo-header.png";

const VitrineHeader = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-primary h-20">
      <div className="section-container h-full">
        <nav className="flex items-center justify-between h-full">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img
              src={logo}
              alt="Cinthia Almeida - Moda Feminina"
              className="h-16 w-auto brightness-0 invert"
            />
          </Link>

          {/* Navigation Links */}
          <ul className="hidden md:flex items-center gap-8">
            <li>
              <Link
                to="/"
                className="font-medium transition-colors duration-200 text-primary-foreground/90 hover:text-primary-foreground"
              >
                Início
              </Link>
            </li>
            <li>
              <Link
                to="/vitrine"
                className="font-medium transition-colors duration-200 text-primary-foreground/90 hover:text-primary-foreground"
              >
                Vitrine
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default VitrineHeader;
