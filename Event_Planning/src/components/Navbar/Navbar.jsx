"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FiArrowUpRight, FiMenu, FiMoon, FiSun, FiX } from "react-icons/fi";

const links = [
    ["Home", "/"],
    ["Villas", "/villas"],
    ["Regions", "/regions"],
    ["About", "/aboutus"],
    ["Contact", "/contact"],
];

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [darkMode, setDarkMode] = useState(false);
    const progressRef = useRef(null);

    useEffect(() => {
        const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        setDarkMode(prefersDark);
        document.documentElement.classList.toggle("dark", prefersDark);
    }, []);

    useEffect(() => {
        let frame = 0;
        const updateProgress = () => {
            if (frame) return;
            frame = window.requestAnimationFrame(() => {
                const scrollable = document.documentElement.scrollHeight - window.innerHeight;
                const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
                if (progressRef.current) {
                    progressRef.current.style.transform = `scaleX(${Math.min(Math.max(progress, 0), 1)})`;
                }
                frame = 0;
            });
        };

        updateProgress();
        window.addEventListener("scroll", updateProgress, { passive: true });
        window.addEventListener("resize", updateProgress);
        return () => {
            window.removeEventListener("scroll", updateProgress);
            window.removeEventListener("resize", updateProgress);
            if (frame) window.cancelAnimationFrame(frame);
        };
    }, []);

    function toggleTheme() {
        setDarkMode((current) => {
            const nextMode = !current;
            document.documentElement.classList.toggle("dark", nextMode);
            return nextMode;
        });
    }

    function closeMenu() {
        setMenuOpen(false);
    }

    return (
        <>
            <div aria-hidden="true" className="scroll-progress">
                <span ref={progressRef} />
            </div>
            <header className="site-header">
                <div className="nav-inner">
                    <nav aria-label="Primary navigation" className={`main-nav ${menuOpen ? "menu-open" : ""}`}>
                        {links.map(([label, href]) => (
                            <Link href={href} key={label} onClick={closeMenu}>{label}</Link>
                        ))}
                    </nav>

                    <Link aria-label="Luxury Rental home" className="brand-mark" href="/" onClick={closeMenu}>
                        <span>LR</span>
                        <span className="brand-name">LUXURY RENTAL</span>
                    </Link>

                    <div className="nav-actions">
                        <button
                            aria-label={`Switch to ${darkMode ? "light" : "dark"} mode`}
                            className="icon-button theme-toggle"
                            onClick={toggleTheme}
                            type="button"
                        >
                            {darkMode ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
                        </button>
                        <Link className="button button-nav" href="/contact">
                            <span>Plan your stay</span><FiArrowUpRight aria-hidden="true" />
                        </Link>
                        <button
                            aria-expanded={menuOpen}
                            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                            className="icon-button menu-toggle"
                            onClick={() => setMenuOpen((open) => !open)}
                            type="button"
                        >
                            {menuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
                        </button>
                    </div>
                </div>
            </header>
        </>
    );
}
