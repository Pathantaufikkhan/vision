import Link from "next/link";
import { User, FileText, Heart, LayoutDashboard } from "lucide-react";
import { DashboardNav } from "./components/dashboard-nav";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="container mx-auto py-8">
        <div className="flex flex-col space-y-8 lg:flex-row lg:space-x-12 lg:space-y-0">
            <aside className="-mx-4 lg:w-1/5">
                <DashboardNav />
            </aside>
            <div className="flex-1">{children}</div>
        </div>
    </div>
  );
}
