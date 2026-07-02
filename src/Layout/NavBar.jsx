import { Menu, X } from "lucide-react";
import { Button } from "../Components/Button";
import { useEffect, useState } from "react";
import { NavLink } from "./NavLink";

export const NavBar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScroll, setIsScroll] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScroll(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={` fixed top-0 right-0 left-0 transition-all duration-500  ${isScroll ? "glass-strong py-3" : "bg-transparent py-5"} z-50`}
    >
      <nav className="container mx-auto px-6 flex items-center justify-between ">
        <a
          href="#"
          className="text-xl text-bold tracking-tight hover:text-primary"
        >
          <span className="text-primary">
            <img
              src="\Logo.png.png"
              alt="Logo"
              className=" relative w-10 h-10   rounded-2xl"
            />
          </span>
        </a>

        <div className=" hidden md:flex items-center gap-1">
          <div className="glass rounded-full px-2 py-1 justify-center gap-1">
            {NavLink.map((link) => (
              <a
                href={link.href}
                key={link.id}
                className="px-4 py-2 text-muted-foreground hover:text-foreground text-sm rounded-full hover:bg-surface "
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <div className="hidden md:block" href="#contact">
          <Button size="sm">Contact Me</Button>
        </div>
        {/* mobile menu display */}
        <div className="md:hidden p-2 text-foreground">
          <button
            onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
            className="cursor-pointer"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>
      {/* mobile display menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden glass-strong animate-fade-in">
          <div className="container mx-auto px-6 py-6 gap-4 flex flex-col ">
            {NavLink.map((link) => (
              <a
                href={link.href}
                key={link.id}
                className=" text-muted-foreground text-lg hover:text-foreground py-2 "
              >
                {link.label}
              </a>
            ))}
            <Button size="sm" href="#contact">
              Contact Me
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};
