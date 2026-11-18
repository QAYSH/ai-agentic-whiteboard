import AppSideBar from "@/components/custom/AppSideBar";
import AppHeader from "@/components/custom/dashboard/AppHeader";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import React from "react";

function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
        <AppSideBar />
        <div className="flex flex-1 flex-col">
            <AppHeader/>
            {children}
        </div>
    </SidebarProvider>
  );
}

export default DashboardLayout;