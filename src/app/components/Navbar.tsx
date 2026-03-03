"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [pakTime, setPakTime] = useState("");
  const [ukTime, setUkTime] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const pakistan = new Date().toLocaleTimeString("en-GB", {
        timeZone: "Asia/Karachi",
        hour: "2-digit",
        minute: "2-digit",
      });

      const uk = new Date().toLocaleTimeString("en-GB", {
        timeZone: "Europe/London",
        hour: "2-digit",
        minute: "2-digit",
      });

      setPakTime(pakistan);
      setUkTime(uk);
    };

    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full">
      <nav className="flex items-center justify-between px-6 md:px-12 py-4">
        {/* LEFT: Logo */}
        <Link href="/" className="text-lg font-semibold tracking-wide">
          Dummy<span className="opacity-60">:website</span>
        </Link>

        {/* MIDDLE: Time (Desktop only) */}
        <div className="hidden md:flex items-center gap-6 text-sm opacity-80">
          <span>🇵🇰 PK {pakTime}</span>
          <span>🇬🇧 UK {ukTime}</span>
        </div>

        {/* RIGHT: Links (Desktop) */}
        <div className="hidden md:flex items-center gap-8 text-sm">
          <Link href="/" className="hover:opacity-60">
            About
          </Link>
          <Link href="/Works" className="hover:opacity-60">
            Works
          </Link>
          <Link href="/Process" className="hover:opacity-60">
            Process
          </Link>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          className="md:hidden text-sm"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </nav>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="md:hidden px-6 pb-6">
          <div className="flex flex-col gap-4 text-sm">
            <div className="flex gap-4 opacity-80">
              <span>🇵🇰 {pakTime}</span>
              <span>🇬🇧 {ukTime}</span>
            </div>

            <Link href="#about" onClick={() => setMenuOpen(false)}>
              About
            </Link>
            <Link href="#works" onClick={() => setMenuOpen(false)}>
              Works
            </Link>
            <Link href="#contact" onClick={() => setMenuOpen(false)}>
              Contact
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
