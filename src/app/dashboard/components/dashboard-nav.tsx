"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";
import { User, FileText, Heart, LayoutDashboard, CalendarClock } from "lucide-react";
import { cn } from "@/lib/utils";


const dashboardNavLinks = [
  { href: "/dashboard", label: "My Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/profile", label: "My Details", icon: User },
  { href: "/dashboard/prescriptions", label: "My Prescriptions", icon: FileText },
  { href: "/dashboard/appointments", label: "My Appointments", icon: CalendarClock },
  { href: "/dashboard/favorites", label: "My Favorites", icon: Heart },
];

export function DashboardNav() {
  const pathname = usePathname();
  
  return (
    <nav className="flex space-x-2 lg:flex-col lg:space-x-0 lg:space-y-1">
      {dashboardNavLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={cn(
            "inline-flex items-center rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground",
            pathname === link.href ? "bg-muted" : "transparent"
          )}
        >
          <link.icon className="mr-2 h-4 w-4" />
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
