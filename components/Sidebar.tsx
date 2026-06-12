"use client";

// We import icons from lucide-react which you installed earlier!
import { Home, BarChart2, Settings, LogOut, Store } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  // usePathname is a Next.js tool that tells us exactly what page the user is looking at.
  const pathname = usePathname();

  // This is a TypeScript array mapping out our navigation items cleanly.
  const navItems = [
    { icon: Home, href: "/" },
    { icon: BarChart2, href: "/dashboard" },
    { icon: Settings, href: "/settings" },
  ];

  return (
    <aside className="w-24 min-h-screen bg-bg-surface flex flex-col items-center py-6 justify-between border-r border-border-line">
      {/* Top Section: Shop Logo */}
      <div className="flex flex-col items-center gap-8 w-full">
        <div className="p-3 bg-brand-orange/20 rounded-xl text-brand-orange">
          <Store className="w-8 h-8" />
        </div>

        {/* Navigation Links */}
        <nav className="flex flex-col gap-4 w-full items-center">
          {navItems.map((item, index) => {
            const Icon = item.icon;
            // If the current URL matches the link, we highlight it orange like Figma!
            const isActive = pathname === item.href;

            return (
              <Link
                key={index}
                href={item.href}
                className={`p-4 rounded-xl transition-all duration-200 relative group ${
                  isActive
                    ? "text-white bg-brand-orange shadow-lg shadow-brand-orange/30"
                    : "text-brand-orange hover:text-white hover:bg-bg-base"
                }`}
              >
                <Icon className="w-6 h-6" />
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom Section: Logout Icon */}
      <button className="p-4 rounded-xl text-brand-orange hover:text-red-400 hover:bg-bg-base transition-colors">
        <LogOut className="w-6 h-6" />
      </button>
    </aside>
  );
}