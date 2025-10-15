"use client"
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, LayoutDashboard, CalendarClock, MessageSquare } from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar"
import Logo from "@/components/logo";
import { cn } from "@/lib/utils";

const adminNavLinks = [
    { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/prescriptions", label: "Prescriptions", icon: FileText },
    { href: "/admin/appointments", label: "Appointments", icon: CalendarClock },
    { href: "/admin/feedback", label: "Feedback", icon: MessageSquare },
];

export function AdminNav() {
    const pathname = usePathname();
    return (
        <Sidebar className="border-r">
          <SidebarHeader>
            <Logo />
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              {adminNavLinks.map(link => (
                <SidebarMenuItem key={link.href}>
                  <Link href={link.href}>
                    <SidebarMenuButton 
                      className={cn(pathname === link.href ? "bg-primary/10 text-primary" : "")}
                      isActive={pathname === link.href}
                      >
                      <link.icon className="h-4 w-4" />
                      <span>{link.label}</span>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
    );
}

    