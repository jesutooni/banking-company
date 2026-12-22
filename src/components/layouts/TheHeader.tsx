"use client";

import AppLogo from "../AppLogo";
import Link from "next/link";
import Icon from "../global/Icon";
import Button from "../global/button";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const TheHeader = () => {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Close the mobile menu with the Escape key.
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const navs = [
    {
      name: "Home",
      path: "/",
    },
    {
      name: "Careers",
      path: "/career",
    },
    {
      name: "About",
      path: "/about",
    },
    {
      name: "Security",
      path: "/security",
    },
  ];
  return (
    <header className="pt-[30px] px-4 relative z-50">
      <nav className="max-w-screen-xl mx-auto rounded-full px-3.5 sm:px-6 py-3.5 bg-grey-11 flex justify-between items-center border border-grey-15">
        <div>
          <AppLogo />
        </div>
        <ul className="hidden md:flex gap-[26px]">
          {navs.map((nav, index) => (
            <li key={index}>
              <Link
                href={nav.path}
                className={`block text-sm text-white hover:text-green transition-colors duration-300 ease-in-out py-2.5 px-[18px] rounded-full ${
                  pathname === nav.path ? "bg-grey-15" : ""
                }`}
              >
                {nav.name}
              </Link>
            </li>
          ))}
        </ul>
        <div className="hidden lg:flex items-center">
          <Button href="/auth/register" theme="transparent" size="sm">
            Sign Up
          </Button>
          <Button href="/auth/login" size="sm">Login</Button>
        </div>
        <button
          type="button"
          className="lg:hidden w-14 h-10 rounded-full bg-green flex items-center justify-center"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Icon name="Hamburger" size={2.5} />
        </button>
      </nav>

      {menuOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden absolute inset-x-4 top-full mt-3 max-w-screen-xl mx-auto bg-grey-11 border border-grey-15 rounded-[20px] p-5"
        >
          <ul className="flex flex-col gap-1">
            {navs.map((nav) => (
              <li key={nav.path}>
                <Link
                  href={nav.path}
                  onClick={() => setMenuOpen(false)}
                  className={`block text-base text-white hover:text-green transition-colors duration-300 ease-in-out py-3 px-[18px] rounded-full ${
                    pathname === nav.path ? "bg-grey-15" : ""
                  }`}
                >
                  {nav.name}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-3 mt-5 pt-5 border-t border-grey-15">
            <Button
              href="/auth/register"
              theme="secondary"
              size="full"
              onClick={() => setMenuOpen(false)}
            >
              Sign Up
            </Button>
            <Button
              href="/auth/login"
              size="full"
              onClick={() => setMenuOpen(false)}
            >
              Login
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default TheHeader;
