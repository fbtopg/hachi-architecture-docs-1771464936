'use client';

import Link from 'next/link';
import ThemeToggle from './ThemeToggle';

export default function Navigation() {
  return (
    <nav className="border-b dark:border-gray-700 p-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-6">
          <Link href="/" className="text-xl font-bold">
            Hachi Docs
          </Link>
          <Link href="/guides" className="hover:text-gray-600 dark:hover:text-gray-300">
            Guides
          </Link>
          <Link href="/api" className="hover:text-gray-600 dark:hover:text-gray-300">
            API
          </Link>
        </div>
        <ThemeToggle />
      </div>
    </nav>
  );
}