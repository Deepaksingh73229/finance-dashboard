"use client"

import { useStore } from "@/store/useStore"
import {
  Avatar,
  AvatarFallback,
} from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"
import { EllipsisVerticalIcon, ShieldIcon, EyeIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { toast } from "sonner"

export function NavUser({
  user,
}: {
  user: {
    name: string
    email: string
    avatar: string
  }
}) {
  const { isMobile } = useSidebar()
  const role = useStore((s) => s.role)
  const setRole = useStore((s) => s.setRole)

  const handleRoleSwitch = (newRole: "admin" | "viewer") => {
    if (newRole === role) return
    setRole(newRole)
    toast.info(`Switched to ${newRole} role`)
  }

  const initials = user.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              <Avatar className="h-8 w-8 rounded-lg">
                <AvatarFallback className="rounded-lg text-xs font-semibold">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">{user.name}</span>
                <span className="truncate text-xs text-muted-foreground">{user.email}</span>
              </div>
              <EllipsisVerticalIcon className="ml-auto size-4" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={4}
          >
            <DropdownMenuLabel className="text-xs text-muted-foreground">Switch Role</DropdownMenuLabel>
            <DropdownMenuGroup>
              <DropdownMenuItem
                onClick={() => handleRoleSwitch("admin")}
                className={role === "admin" ? "bg-muted" : ""}
              >
                <ShieldIcon className="size-4" />
                Admin
                {role === "admin" && <Badge variant="outline" className="ml-auto text-xs">Active</Badge>}
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => handleRoleSwitch("viewer")}
                className={role === "viewer" ? "bg-muted" : ""}
              >
                <EyeIcon className="size-4" />
                Viewer
                {role === "viewer" && <Badge variant="outline" className="ml-auto text-xs">Active</Badge>}
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}