"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react"; // install lucide-react if not already

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-gradient-to-r from-[#0b0d17] to-[#0d1323] text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
       
        <Link href="/" className="flex items-center space-x-2">
          <span className="rounded bg-gradient-to-r from-indigo-500 to-purple-500 p-2 text-2xl font-bold text-white">
            S
          </span>
          <span className="text-xl font-semibold">
            ShopFusion <span className="text-sky-400">Ltd</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden space-x-8 md:flex">
          <Link href="/" className="hover:text-sky-400">Home</Link>
          <Link href="/services" className="hover:text-sky-400">Services</Link>
          <Link href="/portfolio" className="hover:text-sky-400">Portfolio</Link>
          <Link href="/contact" className="hover:text-sky-400">Contact</Link>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle Menu"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-[#0d1323] px-6 pb-4 space-y-3">
          <Link href="/" className="block hover:text-sky-400">Home</Link>
          <Link href="/services" className="block hover:text-sky-400">Services</Link>
          <Link href="/portfolio" className="block hover:text-sky-400">Portfolio</Link>
          <Link href="/contact" className="block hover:text-sky-400">Contact</Link>
        </div>
      )}
    </header>
  );
}