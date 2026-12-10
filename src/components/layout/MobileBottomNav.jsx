import { Link, useLocation } from "react-router-dom";
import { Home, Utensils, Phone } from "lucide-react";

export function MobileBottomNav() {
  const location = useLocation();

  const navItems = [
    { name: "Inicio", path: "/", icon: Home },
    { name: "Menu", path: "/menu", icon: Utensils },
    { name: "Contactos", path: "/contactos", icon: Phone },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-tasca-black border-t border-tasca-darkbeige/30 z-50 pb-safe">
      <div className="flex justify-around items-center h-16">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${
                isActive ? "text-tasca-warm" : "text-tasca-beige/70 hover:text-tasca-beige"
              } transition-colors`}
            >
              <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[10px] font-medium tracking-wide uppercase">{item.name}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}