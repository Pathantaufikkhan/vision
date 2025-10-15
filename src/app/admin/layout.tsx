"use client";

import { ReactNode } from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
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
