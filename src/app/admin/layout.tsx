import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, LayoutDashboard } from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
  SidebarInset,
} from "@/components/ui/sidebar"
import Logo from "@/components/logo";
import { ReactNode } from "react";
import { AdminNav } from "./components/admin-nav";


export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen">
        <AdminNav />
        <main className="flex-1 p-4 md:p-8 bg-secondary/30">
          {children}
        </main>
      </div>
    </SidebarProvider>
  );
}
