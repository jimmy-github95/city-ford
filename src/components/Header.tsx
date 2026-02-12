'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-md">
      {/* Top Bar */}
      <div className="bg-gray-900 text-white py-2 px-4">
        <div className="max-w-6xl mx-auto flex justify-center items-center text-sm gap-4 md:gap-8 flex-wrap">
          <span className="font-bold text-base">🚗 Phát - GIA ĐỊNH FORD</span>
          <span>Liên hệ:</span>
          <a href="tel:0793423468" className="hover:text-yellow-300 font-semibold">📞 0793423468</a>
          <a href="https://www.facebook.com/GiaDinhFord" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 font-semibold">👍 FACEBOOK</a>
          <a href="https://zalo.me/0793423468" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 font-semibold">💬 ZALO</a>
        </div>
      </div>

      {/* Main Nav */}
      <nav className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-red-600">
          GIA ĐỊNH FORD
        </Link>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          ☰
        </button>

        {/* Navigation - Desktop */}
        <div className="hidden md:flex gap-1 text-sm font-semibold">
          <Link href="/" className="px-3 py-2 hover:bg-gray-100 transition">
            Trang chủ
          </Link>
          <Link href="/products" className="px-3 py-2 hover:bg-gray-100 transition">
            Các dòng xe
          </Link>
          <Link href="/booking" className="px-3 py-2 hover:bg-gray-100 transition">
            Lái thử
          </Link>
          <Link href="/booking" className="px-3 py-2 hover:bg-gray-100 transition">
            Tư vấn
          </Link>
          <Link href="/blog" className="px-3 py-2 hover:bg-gray-100 transition">
            Tin tức
          </Link>
          <Link href="/contact" className="px-3 py-2 hover:bg-gray-100 transition">
            Liên hệ
          </Link>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-gray-50 px-4 py-4 flex flex-col gap-3 text-sm font-semibold">
          <Link href="/" onClick={() => setIsMenuOpen(false)}>
            Trang chủ
          </Link>
          <Link href="/products" onClick={() => setIsMenuOpen(false)}>
            Các dòng xe
          </Link>
          <Link href="/booking" onClick={() => setIsMenuOpen(false)}>
            Lái thử
          </Link>
          <Link href="/booking" onClick={() => setIsMenuOpen(false)}>
            Tư vấn
          </Link>
          <Link href="/blog" onClick={() => setIsMenuOpen(false)}>
            Tin tức
          </Link>
          <Link href="/contact" onClick={() => setIsMenuOpen(false)}>
            Liên hệ
          </Link>
        </div>
      )}
    </header>
  );
}
