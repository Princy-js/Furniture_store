
"use client"

import React, { useState } from 'react';
import Link from 'next/link';
import { Search, ShoppingCart, Menu, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import ThemeToggle from '../ui/Themetoggle';
import LanguageSwitcher from '../ui/LanguageSwitcher';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const t = useTranslations('navigation.main');
  const cartItemCount = 2;
  const tHeader = useTranslations('footer');

  // Create navigation links from translations
  const navLinks = [
    { label: t('home'), href: '/en' },
    { label: t('about'), href: '/en/about' },
    { label: t('shop'), href: '/en/shop' },
    { label: t('contact'), href: '/en/contact' },
  ];

  return (
    <>
      {/* Desktop & Mobile Header */}
      <header className="bg-secondary border-b border-gray-200 sticky top-0 z-50">
        <div className="container max-w-8xl mx-auto px-5 sm:px-10 md:px-13 lg:px-22 xl:px-26">
          <div className="flex items-center justify-between h-16">
            
            {/* Left: Logo */}
            <Link href="/en" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <div className="w-6 h-6 bg-primary flex items-center justify-center">
                <div className="w-4 h-3 flex flex-col justify-between">
                  <div className="w-full h-0.5 bg-secondary"></div>
                  <div className="w-full h-0.5 bg-secondary"></div>
                  <div className="w-full h-0.5 bg-secondary"></div>
                </div>
              </div>
              {/* <span className="text-lg font-bold text-primary">INFURNISH</span> */}
               <span className="text-primary font-semibold text-base">{tHeader('logoName')}</span>
            </Link>

            {/* Center: Desktop Navigation (hidden on mobile) */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-primary hover:text-primary-light font-medium text-sm transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <ThemeToggle/>
              <LanguageSwitcher /> 
            </nav>

            {/* Right: Search + Cart + Mobile Menu Button */}
            <div className="flex items-center gap-4">
             
              {/* Search Icon */}
              <button 
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                aria-label="Search"
              >
                <Search size={20} className="text-primary-light" />
              </button>

              {/* Cart Icon with Badge */}
              <Link 
                href="/en/cart"
                className="relative p-2 hover:bg-gray-100 rounded-full transition-colors"
                aria-label="Shopping cart"
              >
                <ShoppingCart size={20} className="text-primary-light" />
                {cartItemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-primary text-secondary text-xs w-5 h-5 flex items-center justify-center rounded-full">
                    {cartItemCount}
                  </span>
                )}
              </Link>

              {/* Mobile Menu Button (visible only on mobile) */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 hover:bg-gray-100 rounded-full transition-colors"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? (
                  <X size={24} className="text-primary-light" />
                ) : (
                  <Menu size={24} className="text-primary-light" />
                )}
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay (Full Screen) */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-primary text-secondary z-40 md:hidden overflow-y-auto">
          <div className="container mx-auto px-6 py-8">
            
            {/* Logo in Mobile Menu */}
            <Link 
              href="/en" 
              className="flex items-center gap-2 mb-12"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <div className="w-6 h-6 bg-secondary flex items-center justify-center">
                <div className="w-4 h-3 flex flex-col justify-between">
                  <div className="w-full h-0.5 bg-primary"></div>
                  <div className="w-full h-0.5 bg-primary"></div>
                  <div className="w-full h-0.5 bg-primary"></div>
                </div>
              </div>
              <span className="text-lg font-bold">INFURNISH</span>
            </Link>

            {/* Navigation Links */}
            <div className="mb-8">
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link 
                      href={link.href}
                      className="text-gray-400 hover:text-secondary transition-colors block"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <ThemeToggle/>
                </li>
                <li>
      <LanguageSwitcher />  {/* ← ADD THIS */}
    </li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </>
  );
}