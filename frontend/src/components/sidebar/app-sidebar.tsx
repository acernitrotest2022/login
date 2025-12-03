"use client"

import * as React from "react"
import { Sun, Moon } from "lucide-react"



import { NavUser } from "@/components/sidebar/nav-user"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
} from "@/components/ui/sidebar"

import { Switch } from "@/components/ui/switch"
import CreateNewChat from "../chat/CreateNewChat"
import NewGroupChatModal from "../chat/NewGroupChatModal"
import GroupChatList from "../chat/GroupChatList"
import AddFriendModal from "../chat/AddFriendModal"
import { useThemeStore } from "@/store/useThemeStore"
import { useEffect } from "react"


export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {

  const {isDark, setTheme, toggleTheme} = useThemeStore();

  useEffect(() => {
    setTheme(isDark);
  }, [isDark])





  return (
    <Sidebar variant="inset" {...props}>

      {/* Headers */}
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild 
            className="bg-gradient-primary"
            >
              <a href="#">
                <div className="flex w-full items-center justify-between px-2">
                  <h1 className="font-bold text-xl text-white">messenger</h1>
                  <div className="flex items-center gap-2">
                    <Sun className="text-white/80 size-4"/>

                    <Switch
                    checked={isDark}
                    onCheckedChange={toggleTheme}
                    className="data-[state=checked]:bg-background/80 "
                    />
                    <Moon className="text-white/80 size-4"/>

                  </div>
                </div>
              </a>
              
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      {/* content */}
      <SidebarContent>
        {/* new chat */}
        <SidebarGroup>
          <SidebarGroupContent>

            <CreateNewChat/>

          </SidebarGroupContent>
        </SidebarGroup>


        {/* group chat */}
        <SidebarGroup>
          {/*  */}
          <SidebarGroupLabel className=" uppercase">

            nhom chat

          </SidebarGroupLabel>
          {/*  */}

          <SidebarGroupAction title="tao nhom" className="cursor-pointer">
            <NewGroupChatModal/>

          </SidebarGroupAction>
          {/*  */}

          <SidebarGroupContent>
            <GroupChatList/>
          </SidebarGroupContent>

        </SidebarGroup>


        {/* dir */}
        <SidebarGroup>
          {/*  */}
          <SidebarGroupLabel className=" uppercase">

            ban be

          </SidebarGroupLabel>
          {/*  */}

          <SidebarGroupAction title="them ban" className="cursor-pointer">
            <AddFriendModal/>

          </SidebarGroupAction>
          {/*  */}

          <SidebarGroupContent>
            <GroupChatList/>
          </SidebarGroupContent>
          
        </SidebarGroup>

      </SidebarContent>


      {/* footer */}
      <SidebarFooter>
        {/* <NavUser user={data.user} /> */}
      </SidebarFooter>
    </Sidebar>
  )
}
