
import React from 'react';
import Link from 'next/link';

export const Navbar = () => {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <Link href="/" className="text-2xl font-montserrat text-brand-dark">
              <span className="font-light">Sow</span>
              <span className="font-bold">brand</span>
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
};
