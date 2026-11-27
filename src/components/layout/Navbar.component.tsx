import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { HiOutlineMenuAlt3 } from "react-icons/hi";
import Container from "./Container.component";
import Logo from "./Logo.component";
import Button from "../shared/form/Button.component";
import { navigation } from "../../constants/Navigation";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white shadow-md"
          : "bg-white/80 backdrop-blur-md"
      }`}
    >
      <Container className="flex h-20 items-center justify-between">
        <Logo />

        <nav className="hidden lg:flex items-center gap-8">
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `font-medium transition-colors ${
                  isActive
                    ? "text-teal-700"
                    : "text-slate-700 hover:text-teal-700"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Button variant="secondary">
            Admission Open
          </Button>

          <Link to="/erp-login">
            <Button variant="outline">
              ERP Login
            </Button>
          </Link>
        </div>

        <button
          className="lg:hidden rounded-lg p-2 hover:bg-slate-100"
          aria-label="Open navigation menu"
        >
          <HiOutlineMenuAlt3 size={28} />
        </button>
      </Container>
    </header>
  );
};

export default Navbar;