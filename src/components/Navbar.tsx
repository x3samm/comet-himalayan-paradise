"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Signature } from "@/components/Signature";

const directLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/chp-enclave", label: "Residences" },
];

const liveFromGroundLink = { href: "/chp-live-from-the-ground", label: "Field notes" };
const faqLink = { href: "/faq", label: "FAQ" };

const navGroups = [
  {
    label: "Explore CHP",
    items: [
      { href: "/why-chp", label: "Why Choose CHP" },
      { href: "/chp-enclave", label: "CHP Enclave" },
      { href: "/accommodation", label: "Places to stay" },
      { href: "/camps", label: "Holiday camps" },
      { href: "/treks", label: "Treks & Trails" },
      { href: "/experiences", label: "Experiences" },
      { href: "/gallery", label: "CHP Gallery" },
      { href: "/facilities", label: "Remote work" },
      { href: "/health-retreat-program", label: "Health & Wellness Retreats" },
      { href: "/chp-operations", label: "CHP Shared Services" },
    ],
  },
  {
    label: "Partnerships",
    items: [
      { href: "/chp-biz-partnership", label: "CHP Business Partnership" },
      { href: "/growth-partner", label: "CHP Growth Partnership" },
      { href: "/group-ownership-model", label: "Group Ownership Model" },
      { href: "/business-investment", label: "Investment Options" },
      { href: "/dream-spaces", label: "Dream Space" },
      { href: "/biz-facilities", label: "Business Facility" },
      { href: "/exclusive-private-spaces", label: "Exclusive Private Spaces" },
      { href: "/gateways", label: "Associate with CHP" },
    ],
  },
  {
    label: "Community",
    items: [
      { href: "/comet-educational-services", label: "Comet Educational Services" },
      { href: "/purpose-driven-space", label: "CHP Gauseva" },
      { href: "/organic", label: "Himalayan Organic & Herbal Farms" },
      { href: "/sanaatan-isht-dev-sthal", label: "Sanatan Dev Sthal" },
    ],
  },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  const pathname = usePathname();
  const isHome = pathname === "/";
  const isLight = scrolled || !isHome || menuOpen;

  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenGroup(null);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const navBg = isLight ? "chp-nav paper-nav" : "chp-nav clear-nav";

  const desktopText = isLight
    ? "text-slate-600 hover:text-slate-900"
    : "text-white hover:text-white hover:bg-white/10";

  const desktopLink =
    "px-2 py-1.5 rounded-full text-[12px] font-medium whitespace-nowrap transition-all duration-200 hover:bg-black/5";

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 border-b transition-all duration-400",
          isLight ? "border-slate-200/70" : "border-white/10",
          navBg
        )}
      >
        <nav
          className="navbar-shell max-w-[100rem] mx-auto px-4 sm:px-5 lg:px-6 flex items-center h-16 min-[1100px]:justify-center"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center shrink-0 transition-transform duration-200 hover:scale-[1.02]"
            aria-label="CHP Himalayan Paradise Home"
          >
            <Signature />
          </Link>

          {/* Desktop Navigation */}
          <div className="navbar-desktop hidden min-[1100px]:flex ml-4 min-[1400px]:ml-3 items-center min-w-0 flex-1 justify-center">
            <ul className="navbar-links flex items-center gap-0.5">
              {/* Home + About */}
              {directLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className={cn(
                      desktopLink,
                      pathname === link.href
                        ? isLight
                          ? "text-green-900 underline underline-offset-8"
                          : "text-white underline underline-offset-8"
                        : desktopText
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}

              {/* Dropdown Groups */}
              {navGroups.map((group) => {
                const isGroupActive = group.items.some(
                  (item) =>
                    item.href &&
                    (item.href === pathname ||
                      pathname.startsWith(`${item.href}/`))
                );

                return (
                  <li
                    key={group.label}
                    className="relative group"
                    onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpenGroup(null); }}
                    onMouseEnter={() =>
                      setOpenGroup(group.label)
                    }
                    onMouseLeave={() =>
                      setOpenGroup(null)
                    }
                  >
                    <button
                      type="button"
                      aria-haspopup="menu"
                      aria-expanded={
                        openGroup === group.label
                      }
                      onClick={event => {
                        const hover = event.detail > 0 && window.matchMedia("(hover: hover)").matches;
                        setOpenGroup(hover || openGroup !== group.label ? group.label : null);
                      }}
                      className={cn(
                        desktopLink,
                        "flex items-center gap-1",
                        isGroupActive
                          ? isLight
                            ? "text-green-900 underline underline-offset-8"
                            : "text-white underline underline-offset-8"
                          : desktopText
                      )}
                    >
                      {group.label}

                      <ChevronDown
                        className={cn(
                          "w-3.5 h-3.5 transition-transform duration-200",
                          openGroup === group.label &&
                            "rotate-180"
                        )}
                      />
                    </button>

                    <div
                      className={cn(
                        "absolute left-0 top-full pt-2 transition-all duration-150",
                        openGroup === group.label
                          ? "opacity-100 visible translate-y-0"
                          : "opacity-0 invisible translate-y-1"
                      )}
                    >
                      <ul
                        className="min-w-[220px] bg-white rounded-xl shadow-lg shadow-black/10 border border-slate-100 py-2 z-50"
                        role="menu"
                        aria-label={group.label}
                      >
                        <li className="px-4 pt-1.5 pb-1 text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                          {group.label}
                        </li>

                        {group.items.map((item) => (
                          <li
                            key={item.label}
                            role="none"
                          >
                            {item.href ? (
                              <Link
                                href={item.href}
                                role="menuitem" onClick={() => setOpenGroup(null)}
                                className="block px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors"
                              >
                                {item.label}
                              </Link>
                            ) : (
                              <span className="block px-4 py-2 text-sm font-medium text-slate-500">
                                {item.label}
                              </span>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                );
              })}

              <li>
                <Link
                  href={faqLink.href}
                  className={cn(
                    desktopLink,
                    pathname === faqLink.href
                      ? isLight
                        ? "text-green-900 underline underline-offset-8"
                        : "text-white underline underline-offset-8"
                      : desktopText
                  )}
                >
                  {faqLink.label}
                </Link>
              </li>
            </ul>
          </div>

          {/* Desktop Actions */}
          <div className="navbar-actions hidden min-[1100px]:flex items-center gap-2.5 shrink-0 ml-3">
            {/* Field notes */}
            <Link
              href={liveFromGroundLink.href}
              className={cn(
                "navbar-ownership text-[12px] font-semibold px-3 py-2 rounded-full border whitespace-nowrap transition-all duration-200 hover:shadow-md hover:-translate-y-0.5",
                isLight
                  ? "bg-amber-600 hover:bg-amber-700 text-white border-amber-700/20"
                  : "bg-amber-500/90 hover:bg-amber-500 text-white border-amber-300/30 backdrop-blur-sm"
              )}
            >
              {liveFromGroundLink.label}
            </Link>

            {/* Contact */}
            <Link
              href="/contact"
              className="navbar-contact bg-green-900 hover:bg-green-800 text-white text-[12px] font-semibold px-3 py-2 rounded-full whitespace-nowrap transition-all duration-200 hover:shadow-lg hover:shadow-green-900/25 hover:-translate-y-0.5"
            >
              Contact CHP
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className={cn(
              "ml-auto min-[1100px]:hidden p-2 rounded-lg",
              isLight
                ? "text-slate-700"
                : "text-white"
            )}
            aria-label={
              menuOpen ? "Close menu" : "Open menu"
            }
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </nav>
      </header>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{
              opacity: 0,
              y: -8,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: -8,
            }}
            transition={{
              duration: 0.2,
            }}
            className="chp-drawer fixed inset-0 z-40 overflow-y-auto bg-[#f8f7f3] px-6 pt-16"
          >
            <ul className="flex flex-col gap-1 py-6">
              {/* Home + About */}
              {directLinks.map((link, i) => (
                <motion.li
                  key={link.label}
                  initial={{
                    opacity: 0,
                    x: -16,
                  }}
                  animate={{
                    opacity: 1,
                    x: 0,
                  }}
                  transition={{
                    delay: i * 0.045,
                  }}
                >
                  <Link
                    href={link.href}
                    onClick={() =>
                      setMenuOpen(false)
                    }
                    className={cn(
                      "flex items-center py-3 px-4 rounded-xl text-lg font-medium transition-colors",
                      pathname === link.href
                        ? "bg-green-900/10 text-green-900"
                        : "text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                    )}
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}

              {/* Mobile Dropdown Groups */}
              {navGroups.map(
                (group, groupIndex) => (
                  <motion.li
                    key={group.label}
                    initial={{
                      opacity: 0,
                      x: -16,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                    }}
                    transition={{
                      delay:
                        (groupIndex +
                          directLinks.length) *
                        0.045,
                    }}
                    className="pt-3"
                  >
                    <span className="block px-4 pb-1 text-xs font-semibold uppercase tracking-widest text-slate-400">
                      {group.label}
                    </span>

                    <ul>
                      {group.items.map((item) => (
                        <li key={item.label}>
                          {item.href ? (
                            <Link
                              href={item.href}
                              onClick={() =>
                                setMenuOpen(false)
                              }
                              className="flex items-center py-2.5 px-4 rounded-xl text-base font-medium text-slate-500 hover:bg-slate-50 hover:text-slate-900 transition-colors"
                            >
                              {item.label}
                            </Link>
                          ) : (
                            <span className="flex items-center py-2.5 px-4 text-base font-medium text-slate-500">
                              {item.label}
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </motion.li>
                )
              )}

              <motion.li
                initial={{
                  opacity: 0,
                  x: -16,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                }}
                transition={{
                  delay:
                    (navGroups.length +
                      directLinks.length +
                      1) *
                    0.045,
                }}
              >
                <Link
                  href={faqLink.href}
                  onClick={() =>
                    setMenuOpen(false)
                  }
                  className={cn(
                    "flex items-center py-3 px-4 rounded-xl text-lg font-medium transition-colors",
                    pathname === faqLink.href
                      ? "bg-green-900/10 text-green-900"
                      : "text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                  )}
                >
                  {faqLink.label}
                </Link>
              </motion.li>
            </ul>

            {/* Mobile Actions */}
            <div className="border-t border-slate-100 pt-6 pb-12 flex flex-col gap-3">
              <Link
                href={liveFromGroundLink.href}
                onClick={() =>
                  setMenuOpen(false)
                }
                className="w-full bg-amber-600 hover:bg-amber-700 text-white font-semibold py-3.5 rounded-xl text-center transition-colors"
              >
                {liveFromGroundLink.label}
              </Link>

              <Link
                href="/contact"
                onClick={() =>
                  setMenuOpen(false)
                }
                className="w-full bg-green-900 hover:bg-green-800 text-white font-semibold py-3.5 rounded-xl text-center transition-colors"
              >
                Contact CHP
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
