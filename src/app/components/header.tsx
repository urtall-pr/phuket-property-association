"use client";

import { Home } from "lucide-react";
import { CurrencySelector } from "./currency-selector";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white">
      <div className="container mx-auto flex h-14 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Home className="h-5 w-5 text-blue-600" />
          <div>
            <h1 className="text-lg font-semibold">Таиланд</h1>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block text-xs text-gray-500">Валюта:</div>
          <CurrencySelector />
        </div>
      </div>
    </header>
  );
}
