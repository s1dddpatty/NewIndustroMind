"use client";

import { Bell, Search } from "lucide-react";

export function Header() {
  return (
    <header className="flex h-16 items-center justify-between border-b border-[#334155] bg-[#0F172A] px-6">
      <div className="flex items-center flex-1">
        <div className="relative w-full max-w-md">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <Search className="h-4 w-4 text-[#88929b]" />
          </div>
          <input
            type="text"
            suppressHydrationWarning
            className="block w-full rounded-md border border-[#334155] bg-[#161c22] py-1.5 pl-10 pr-3 text-sm text-[#dde3eb] placeholder-[#88929b] focus:border-[#0ea5e9] focus:outline-none focus:ring-1 focus:ring-[#0ea5e9]"
            placeholder="Search equipment, documents, regulations..."
          />
        </div>
      </div>
      <div className="flex items-center space-x-4">
        <button suppressHydrationWarning className="relative p-2 text-[#88929b] hover:text-[#dde3eb]">
          <Bell className="h-5 w-5" />
          <span className="absolute top-1.5 right-1.5 block h-2 w-2 rounded-full bg-[#ffb4ab] ring-2 ring-[#0F172A]" />
        </button>
      </div>
    </header>
  );
}
