"use client";
import { 
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarGroup,
    SidebarGroupLabel,
    SidebarMenuButton,
} from "@/components/ui/sidebar";
import Image from "next/image";
import { Button } from "../ui/button";
import { Archive, Files, LayoutGridIcon, Settings, Sparkles, User } from "lucide-react";
import { usePathname } from "next/navigation";
import { Progress } from "../ui/progress";
import { useUser } from "@clerk/nextjs";

export default function AppSideBar() {

    const path=usePathname();
    const {user}=useUser();

    return (
        <Sidebar>
            <SidebarHeader className="p-4">
                <div className="flex items-center gap-2">
                    <Image src="/logo.svg" alt="Logo" width={30} height={30} />
                <h2 className="text-xl font-bold" >VectraBoard</h2>
                </div>
            </SidebarHeader>
            <SidebarContent>
                <SidebarGroup>
                    <Button>+ Create New Board
                    </Button>        
                </SidebarGroup>

                <SidebarGroup>
                        <SidebarGroupLabel>
                            My Boards
                        </SidebarGroupLabel>
                        <SidebarMenuButton className="p-5" isActive={path==="/dashboard"} >
                            <LayoutGridIcon />
                            <span>All Files</span>
                        </SidebarMenuButton>

                        <SidebarMenuButton className="p-5 mt-2" isActive={path==="/shared-files"} >
                            <User />
                            <span>Shared</span>
                        </SidebarMenuButton>

                        <SidebarMenuButton className="p-5 mt-2"  isActive={path==="/archived"} >
                            <Archive />
                            <span>Archived</span>
                        </SidebarMenuButton>

                </SidebarGroup>

                <SidebarGroup>
                    <SidebarGroupLabel>Others</SidebarGroupLabel>

                    <SidebarMenuButton className="p-5" isActive={path==="/ai"} >
                        <Sparkles />
                        <span>AI Helper</span>
                    </SidebarMenuButton>

                    <SidebarMenuButton className="p-5" isActive={path==="/settings"} >
                        <Settings />
                        <span>Settings</span>
                    </SidebarMenuButton>

                    

                </SidebarGroup>

            </SidebarContent>
            <SidebarFooter>
                <Button>
                   + Created New Board
                </Button>
                <div className=" p-4 my-4 border rounded-md">
                    <h2 className="text-sm flex justify-between mb-1"> 2 files created <span>total 3</span></h2>
                    <Progress value={66} className={"h-2 mt-2"} />
                </div>

                <div className="flex items-center gap-2 p-4 border rounded-md">

                        <Image src={user?.imageUrl ?? ''} alt="User Image" width={40} height={40} className="rounded-full"/>

                    
                        <h2>
                            {user?.firstName} {user?.lastName}
                        </h2>
                    </div>
            </SidebarFooter>
        </Sidebar>
    );
}