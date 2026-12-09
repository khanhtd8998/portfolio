import {
  Briefcase,
  Code,
  Folder,
  Home,
  Mail,
  User,
  Menu,
  X,
  Play,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import { useTranslation } from "react-i18next";
import { AnimatedThemeToggler } from "./ui/animated-theme-toggler";
import { SelectLanguage } from "./ui/component/SelectLanguage";
import { RainbowButton } from "./ui/rainbow-button";

const navItems = [
  { id: "home", name: "Home", icon: <Home size={18} /> },
  { id: "about", name: "About", icon: <User size={18} /> },
  { id: "experience", name: "Experience", icon: <Briefcase size={18} /> },
  { id: "project", name: "Project", icon: <Folder size={18} /> },
  { id: "skill", name: "Skill", icon: <Code size={18} /> },
  { id: "contact", name: "Contact", icon: <Mail size={18} /> },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const { t } = useTranslation();
  const headerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target || !event.target.isConnected) return;
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("touchstart", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, [open]);

  const clickLockRef = useRef(false);
  const clickTimeoutRef = useRef(null);

  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      setActiveId(id);
      clickLockRef.current = true;
      if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
      clickTimeoutRef.current = setTimeout(() => {
        clickLockRef.current = false;
      }, 800);

      const offset = -70;
      const top = element.getBoundingClientRect().top + window.scrollY + offset;

      window.scrollTo({
        top,
        behavior: "smooth",
      });
    }
    if (window.innerWidth < 768) {
      setOpen(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      if (clickLockRef.current) return;

      const isAtBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 20;
      if (isAtBottom) {
        setActiveId(navItems[navItems.length - 1].id);
        return;
      }

      const scrollOffset = 180;
      let currentId = navItems[0].id;

      for (const navItem of navItems) {
        const el = document.getElementById(navItem.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= scrollOffset) {
            currentId = navItem.id;
          }
        }
      }

      setActiveId(currentId);
    };

    const unlockOnUserInput = () => {
      clickLockRef.current = false;
      if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("wheel", unlockOnUserInput, { passive: true });
    window.addEventListener("touchmove", unlockOnUserInput, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("wheel", unlockOnUserInput);
      window.removeEventListener("touchmove", unlockOnUserInput);
      if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
    };
  }, []);

  return (
    <header 
      ref={headerRef}
      className="fixed top-8 left-1/2 -translate-x-1/2 z-50 w-full md:w-auto md:min-w-[740px] lg:min-w-[800px] xl:min-w-[840px] max-w-[95vw] px-4"
    >
      {/* Desktop Nav */}
      <nav className="hidden md:flex items-center justify-between lg:justify-evenly gap-1 lg:gap-3 rounded-full dark:bg-black shadow-[var(--shadow-glow)] bg-white/80 backdrop-blur-md px-3 lg:px-6 py-2">
        {navItems.map((item) => {
          const isActive = item.id === activeId;
          return (
            <button
              key={item.id}
              onClick={() => handleScrollTo(item.id)}
              className="relative flex items-center gap-2 rounded-full px-3 lg:px-4 py-2 text-sm md:text-md font-medium text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors whitespace-nowrap"
            >
              {isActive && (
                <motion.div
                  layoutId="active-pill"
                  className="absolute inset-0 rounded-full bg-gradient-primary"
                  transition={{ type: "spring", stiffness: 800, damping: 30 }}
                />
              )}
              <span
                className={`flex items-center gap-1 lg:gap-2 relative z-10 whitespace-nowrap ${
                  isActive ? "text-white text-sm lg:text-md" : ""
                }`}
              >
                {item.icon}
                <span className="hidden sm:inline whitespace-nowrap">
                  {t(`words_title.${item.id}`)}
                </span>
              </span>
            </button>
          );
        })}
      </nav>

      {/* Mobile Button */}
      <div className="md:hidden flex justify-end">
        <button
          onClick={() => setOpen(!open)}
          className="bg-white/90 dark:bg-black backdrop-blur-md shadow-[var(--shadow-glow)] p-2 rounded-full"
        >
          {open ? (
            <X className="dark:text-white" size={22} />
          ) : (
            <Menu className="dark:text-white" size={22} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence mode="wait">
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-10 w-[90%] left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 bg-transparent rounded-2xl dark:bg-black/70 backdrop-blur-md shadow-[var(--shadow-glow)] p-4 md:hidden"
          >
            {navItems.map((item) => {
              const isActive = item.id === activeId;
              return (
                <button
                  key={item.id}
                  onClick={() => handleScrollTo(item.id)}
                  className={`flex justify-start items-center w-32 gap-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-indigo-600 font-semibold"
                      : "text-gray-600 dark:text-gray-200 hover:text-black"
                  }`}
                >
                  {item.icon}
                  {t(`words_title.${item.id}`)}
                </button>
              );
            })}
            <div className="flex items-center space-x-3">
              <AnimatedThemeToggler />
              <SelectLanguage />
              <RainbowButton asChild className="size-10 rounded-full !bg-transparent" variant="outline">
                <a
                  href="https://game.miss.io.vn"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Play game"
                  onClick={() => setOpen(false)}
                >
                  <Play />
                </a>
              </RainbowButton>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
