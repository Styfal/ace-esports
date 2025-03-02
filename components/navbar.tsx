"use client"

import type React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, Info, GamepadIcon, Newspaper, GroupIcon } from "lucide-react"
import Image from "next/image"

const NavItem = ({ href, children }: { href: string; children: React.ReactNode }) => {
  const pathname = usePathname()
  const isActive = pathname === href

  return (
    <Link
      href={href}
      className={`relative text-white hover:text-blue-400 transition-colors duration-300 group uppercase ${
        isActive ? "text-blue-400" : ""
      }`}
    >
      {children}
      <span
        className={`absolute left-0 bottom-0 w-full h-0.5 bg-blue-500 transform ${
          isActive ? "scale-x-100" : "scale-x-0"
        } group-hover:scale-x-100 transition-transform duration-300`}
      ></span>
    </Link>
  )
}

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-sm py-5 border-b border-gray-800">
  <div className="container mx-auto flex justify-between items-center p-4">
    <Link href="/" className="flex items-center space-x-2 text-2xl font-bold text-blue-400">
      <Image
        src="/Photos/aceicon.png" // Update this path to match your file name
        alt="Ace Esports Logo"
        width={64}
        height={64}
        className="w-10 h-10"
      />
      <span className="text-white">ACE ESPORTS</span>
    </Link>

    {/* Desktop Menu */}
    <div className="hidden md:flex space-x-6">
      <NavItem href="/">HOME</NavItem>
      <NavItem href="/tournaments">
        <GamepadIcon className="inline-block mr-1" size={18} />
        TOURNAMENTS
      </NavItem>
      <NavItem href="/teams">
        <GroupIcon className="inline-block mr-1" size={18} />
        TEAMS
      </NavItem>
      <NavItem href="/about">
        <Info className="inline-block mr-1" size={18} />
        ABOUT
      </NavItem>
      <NavItem href="/news">
        <Newspaper className="inline-block mr-1" size={18} />
        NEWS
      </NavItem>
    </div>

    {/* Mobile Menu Container */}
    <div className="md:hidden relative group">
      {/* Menu Button */}
      <button className="text-white p-2">
        <Menu size={24} />
      </button>

      {/* Mobile Menu - Shows on Hover */}
      <div className="absolute right-0 top-full mt-2 w-48 py-2 bg-gray-900 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
        <div className="space-y-2">
          <Link href="/" className="block px-4 py-2 text-gray-300 hover:bg-gray-800 hover:text-blue-400">
            HOME
          </Link>
          <Link href="/tournaments" className="block px-4 py-2 text-gray-300 hover:bg-gray-800 hover:text-blue-400">
            TOURNAMENTS
          </Link>
          <Link href="/teams" className="block px-4 py-2 text-gray-300 hover:bg-gray-800 hover:text-blue-400">
            TEAMS
          </Link>
          <Link href="/about" className="block px-4 py-2 text-gray-300 hover:bg-gray-800 hover:text-blue-400">
            ABOUT
          </Link>
          <Link href="/news" className="block px-4 py-2 text-gray-300 hover:bg-gray-800 hover:text-blue-400">
            NEWS
          </Link>
        </div>
      </div>
    </div>
  </div>
</nav>

  )
}

