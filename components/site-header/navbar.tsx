/**
 * Top navigation bar component
 */
"use client";

import React from "react";

interface NavbarProps {
  // TODO: Add proper props
}

export function Navbar({}: NavbarProps) {
  return (
    <nav className="h-12 border-b bg-white dark:bg-gray-900 flex items-center px-4">
      <div className="flex items-center space-x-4">
        <h1 className="font-semibold">Lipi</h1>
        {/* TODO: Implement breadcrumbs, search, user menu, etc. */}
      </div>
    </nav>
  );
}