"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { useScroll } from "@/hooks/use-scroll";

type ServicesNavLink = Extract<(typeof NAV_LINKS)[number], { id: string }>;
const servicesLink = NAV_LINKS.find((link): link is ServicesNavLink => "id" in link && link.id === "layanan");
const DESKTOP_DROPDOWN_ID = "nav-services-desktop";
const MOBILE_DROPDOWN_ID = "nav-services-mobile";
const MOBILE_MENU_ID = "mobile-navigation";

function isActivePath(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

function isServicesActive(pathname: string) {
  return pathname.startsWith("/layanan");
}

export function Navbar() {
  const pathname = usePathname();
  const { isScrolled } = useScroll();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isDesktopServicesOpen, setIsDesktopServicesOpen] = useState(false);
  const isServicesLinkActive = isServicesActive(pathname);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  // Close all menus whenever the route changes
  useEffect(() => {
    setIsDesktopServicesOpen(false);
    setIsMobileMenuOpen(false);
    setIsServicesOpen(false);
  }, [pathname]);

  // Close mobile dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target as Node)) {
        setIsMobileMenuOpen(false);
        setIsServicesOpen(false);
      }
    };

    if (isMobileMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
        setIsServicesOpen(false);
        setIsDesktopServicesOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false);
        setIsServicesOpen(false);
        setIsDesktopServicesOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setIsServicesOpen(false);
  };

  return (
    <nav
      ref={mobileMenuRef}
      aria-label="Primary navigation"
      role="navigation"
      className={cn(
        "sticky top-0 z-50 py-1 transition-all duration-300",
        {
          "bg-white/95 backdrop-blur-md shadow-sm": isScrolled || isMobileMenuOpen,
          "bg-white/95 backdrop-blur-md border-b border-teal-100/60 shadow-sm": !isScrolled && !isMobileMenuOpen,
        }
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2" onClick={closeMobileMenu}>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent text-white shadow-sm">
            <span className="font-heading text-xl font-bold">C</span>
          </div>
          <span className="font-heading text-xl font-bold text-foreground tracking-tight">CARE ONE MEDISLINE</span>
        </Link>

        <div className="hidden items-center justify-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const isServicesEntry = "id" in link && link.id === "layanan" && servicesLink;
            const active = isServicesEntry ? isServicesLinkActive : isActivePath(pathname, link.href);

            if (isServicesEntry && servicesLink) {
              return (
                <div
                  key={link.label}
                  className="group relative flex items-center"
                  onMouseLeave={() => setIsDesktopServicesOpen(false)}
                >
                  {/* Label — clickable: navigates to /#layanan */}
                  <Link
                    href={servicesLink.href}
                    className={cn(
                      "inline-flex items-center rounded-l-lg px-3 py-2 text-sm transition-colors hover:text-primary",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
                      {
                        "font-medium text-primary": isServicesLinkActive,
                        "text-foreground": !isServicesLinkActive,
                      }
                    )}
                  >
                    {servicesLink.label}
                  </Link>

                  {/* Chevron — toggle dropdown (click + keyboard) */}
                  <button
                    type="button"
                    className={cn(
                      "inline-flex items-center rounded-r-lg px-1 py-2 transition-colors hover:text-primary",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
                      {
                        "font-medium text-primary": isServicesLinkActive,
                        "text-foreground": !isServicesLinkActive,
                      }
                    )}
                    aria-haspopup="true"
                    aria-expanded={isDesktopServicesOpen}
                    aria-controls={DESKTOP_DROPDOWN_ID}
                    onClick={() => setIsDesktopServicesOpen((open) => !open)}
                  >
                    <ChevronDown className={cn("h-4 w-4 transition-transform", { "rotate-180": isDesktopServicesOpen || undefined })} aria-hidden="true" />
                  </button>

                  {/* Panel: visible on hover, keyboard focus-within, or explicit open */}
                  <ul
                    id={DESKTOP_DROPDOWN_ID}
                    className={cn(
                      "absolute left-0 top-full z-30 mt-2 min-w-64 rounded-xl border border-border bg-white p-2 shadow-lg transition-all duration-200",
                      {
                        "translate-y-0 opacity-100 pointer-events-auto": isDesktopServicesOpen,
                        "translate-y-2 opacity-0 pointer-events-none": !isDesktopServicesOpen,
                      },
                      // CSS-driven open on hover/focus-within (keyboard accessible)
                      "group-hover:translate-y-0 group-hover:opacity-100 group-hover:pointer-events-auto",
                      "group-focus-within:translate-y-0 group-focus-within:opacity-100 group-focus-within:pointer-events-auto"
                    )}
                  >
                    {servicesLink.children.map((service) => {
                      const serviceActive = isActivePath(pathname, service.href);

                      return (
                        <li key={service.href}>
                          <Link
                            href={service.href}
                            className={cn(
                              "block rounded-lg px-3 py-2 text-sm transition-colors hover:bg-primary/10 hover:text-primary",
                              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
                              {
                                "bg-primary/10 font-medium text-primary": serviceActive,
                                "text-foreground": !serviceActive,
                              }
                            )}
                            onClick={() => setIsDesktopServicesOpen(false)}
                          >
                            {service.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            }

            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative rounded-lg px-3 py-2 text-sm transition-colors hover:text-primary",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
                  {
                    "font-medium text-primary": active,
                    "text-foreground": !active,
                  }
                )}
              >
                {link.label}
                {active && (
                  <span className="absolute bottom-0 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-primary" aria-hidden="true" />
                )}
              </Link>
            );
          })}
        </div>

        <div className="hidden md:block">
          <Link
            href="/booking"
            className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-primary to-accent px-6 py-2.5 text-sm font-medium text-white shadow-md transition-all hover:shadow-lg hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Booking
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={isMobileMenuOpen}
          aria-controls={MOBILE_MENU_ID}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-primary/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 md:hidden"
          onClick={() => {
            setIsMobileMenuOpen((open) => !open);
            setIsServicesOpen(false);
          }}
        >
          {isMobileMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile dropdown panel */}
      <div
        id={MOBILE_MENU_ID}
        className={cn(
          "overflow-hidden border-t border-border/50 bg-white transition-all duration-300 ease-in-out md:hidden",
          {
            "max-h-[calc(100vh-5rem)] opacity-100": isMobileMenuOpen,
            "max-h-0 opacity-0": !isMobileMenuOpen,
          }
        )}
        aria-hidden={!isMobileMenuOpen}
      >
        <div className="flex flex-col gap-1 px-4 py-3">
          {NAV_LINKS.map((link) => {
            const isServicesEntry = "id" in link && link.id === "layanan" && servicesLink;
            const active = isServicesEntry ? isServicesLinkActive : isActivePath(pathname, link.href);

            if (isServicesEntry && servicesLink) {
              return (
                <div key={link.label} className="rounded-lg">
                  <div className="flex items-stretch rounded-lg hover:bg-primary/10">
                    <Link
                      href={servicesLink.href}
                      className={cn(
                        "flex flex-1 items-center rounded-l-lg px-3 py-3 text-left text-base transition-colors hover:text-primary",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
                        {
                          "font-medium text-primary": isServicesLinkActive,
                          "text-foreground": !isServicesLinkActive,
                        }
                      )}
                      onClick={closeMobileMenu}
                    >
                      {servicesLink.label}
                    </Link>

                    <button
                      type="button"
                      className={cn(
                        "flex items-center rounded-r-lg px-3 py-3 transition-colors hover:text-primary",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
                        {
                          "font-medium text-primary": isServicesLinkActive,
                          "text-foreground": !isServicesLinkActive,
                        }
                      )}
                      aria-haspopup="true"
                      aria-expanded={isServicesOpen}
                      aria-controls={MOBILE_DROPDOWN_ID}
                      onClick={() => setIsServicesOpen((open) => !open)}
                    >
                      <ChevronDown
                        className={cn("h-5 w-5 transition-transform", {
                          "rotate-180": isServicesOpen,
                        })}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  <div
                    className={cn(
                      "overflow-hidden transition-all duration-200 ease-in-out",
                      {
                        "max-h-96 opacity-100 mt-1": isServicesOpen,
                        "max-h-0 opacity-0": !isServicesOpen,
                      }
                    )}
                  >
                    <ul id={MOBILE_DROPDOWN_ID} className="rounded-lg bg-primary/5 p-2">
                      {servicesLink.children.map((service) => {
                        const serviceActive = isActivePath(pathname, service.href);

                        return (
                          <li key={service.href}>
                            <Link
                              href={service.href}
                              className={cn(
                                "block rounded-lg px-3 py-3 text-sm transition-colors hover:bg-white hover:text-primary",
                                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
                                {
                                  "bg-white font-medium text-primary": serviceActive,
                                  "text-foreground": !serviceActive,
                                }
                              )}
                              onClick={closeMobileMenu}
                            >
                              {service.label}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-lg px-3 py-3 text-base transition-colors hover:bg-primary/10 hover:text-primary",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
                  {
                    "bg-primary/10 font-medium text-primary": active,
                    "text-foreground": !active,
                  }
                )}
                onClick={closeMobileMenu}
              >
                {link.label}
              </Link>
            );
          })}

          <Link
            href="/booking"
            className="mt-2 w-full rounded-lg bg-gradient-to-r from-primary to-accent px-4 py-3 text-center text-base font-medium text-white shadow-md transition-all hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            onClick={closeMobileMenu}
          >
            Booking
          </Link>
        </div>
      </div>
    </nav>
  );
}
