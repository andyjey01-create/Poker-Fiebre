"use client";

import { Search, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FortuneWheel } from "@/components/FortuneWheel";
import { useState } from "react";

export function Header() {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [dropdownTimeout, setDropdownTimeout] = useState<NodeJS.Timeout | null>(null);
  const [isFortuneWheelOpen, setIsFortuneWheelOpen] = useState(false);

  const handleMouseEnter = (title: string) => {
    if (dropdownTimeout) {
      clearTimeout(dropdownTimeout);
      setDropdownTimeout(null);
    }
    setActiveDropdown(title);
  };

  const handleMouseLeave = () => {
    const timeout = setTimeout(() => {
      setActiveDropdown(null);
    }, 150); // 150ms delay before hiding
    setDropdownTimeout(timeout);
  };

  const navigationItems = [
    {
      title: "Contenido",
      items: [
        "Videos",
        "Artículos",
        "Historias"
      ]
    },
    {
      title: "Freerolls",
      items: [
        "Promociones y Bonuses",
        "Mejores Sitios",
        "Contraseñas de Freerolls"
      ]
    },
    {
      title: "Herramientas",
      items: [
        "Calculadora de Manos",
        "Tu vs Bot",
        "Quizzes"
      ]
    },
    {
      title: "Historias de Grinders",
      items: [
        "Relatos de Grinders",
        "Entrevistas"
      ]
    }
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 max-w-full">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center space-x-4 flex-shrink-0">
            <div className="text-xl md:text-2xl font-bold">
              <span className="text-white">Poker</span>
              <span className="poker-red">•</span>
              <span className="poker-red">Fiebre</span>
            </div>
          </div>

          {/* Navigation Menu */}
          <nav className="hidden lg:flex flex-1 justify-center">
            <ul className="flex space-x-8">
              {navigationItems.map((item) => (
                <li
                  key={item.title}
                  className="relative group"
                  onMouseEnter={() => handleMouseEnter(item.title)}
                  onMouseLeave={handleMouseLeave}
                >
                  <button className="navigation-item text-sm font-medium flex items-center gap-1 py-2">
                    {item.title}
                    <ChevronDown className="h-3 w-3" />
                  </button>

                  {/* Dropdown Menu with improved spacing */}
                  {activeDropdown === item.title && (
                    <div
                      className="absolute top-full left-0 mt-0 w-64 bg-background border border-border rounded-md shadow-lg p-3 z-50"
                      onMouseEnter={() => handleMouseEnter(item.title)}
                      onMouseLeave={handleMouseLeave}
                    >
                      {item.items.map((subItem) => (
                        <a
                          key={subItem}
                          href="#"
                          className="block rounded-md p-3 text-sm text-white/90 hover:bg-accent hover:text-white transition-colors"
                        >
                          {subItem}
                        </a>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* Right side - Search and Fortune Wheel */}
          <div className="flex items-center space-x-2 flex-shrink-0">
            <div className="relative hidden xl:block">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Buscar..."
                className="w-48 pl-10 bg-muted/50 border-border"
              />
            </div>

            {/* Fortune Wheel Button - Responsive */}
            <Button
              onClick={() => setIsFortuneWheelOpen(true)}
              className="bg-poker-red hover:bg-poker-red/90 text-white px-3 py-2"
            >
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center flex-shrink-0">
                  <div className="w-3 h-3 bg-poker-red rounded-full"></div>
                </div>
                <div className="text-left hidden md:block">
                  <div className="text-xs font-semibold leading-tight">Rueda</div>
                  <div className="text-xs opacity-90 leading-tight">Fortuna</div>
                </div>
              </div>
            </Button>
          </div>
        </div>
      </div>

      {/* Fortune Wheel Modal */}
      <FortuneWheel
        isOpen={isFortuneWheelOpen}
        onClose={() => setIsFortuneWheelOpen(false)}
      />
    </header>
  );
}
