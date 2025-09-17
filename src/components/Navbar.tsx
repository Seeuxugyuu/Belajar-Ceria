import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

const Navbar = () => {
  const location = useLocation();

  const navItems = [
    { path: "/", label: "🏠 Beranda" },
    { path: "/materi", label: "📚 Materi" },
    { path: "/kuis", label: "🎯 Kuis" },
  ];

  return (
    <nav className="bg-gradient-primary shadow-lg sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl animate-bounce">🌟</span>
            <span className="text-xl font-bold text-primary-foreground font-fun">
              Belajar Ceria
            </span>
          </Link>
          
          <div className="flex space-x-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:scale-105",
                  location.pathname === item.path
                    ? "bg-white/20 text-primary-foreground animate-pulse-glow"
                    : "text-primary-foreground/80 hover:bg-white/10 hover:text-primary-foreground"
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;