"use client"

import { useStore } from "@/store/useStore"
import { motion } from "framer-motion"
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
    toast.success(`Switched to ${newRole} role`, {
      description: "Your dashboard view has been updated.",
    })
  }

  const initials = user.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            {/* Added 'group' for synchronized hover effects and refined transition timings */}
            <SidebarMenuButton
              size="lg"
              className="group relative h-14 overflow-hidden rounded-xl border border-transparent transition-all duration-300 hover:border-border/50 hover:bg-muted/40 hover:shadow-sm data-[state=open]:border-border/50 data-[state=open]:bg-muted/40 data-[state=open]:shadow-sm"
            >
              {/* Premium Avatar with subtle ring and gradient */}
              <Avatar className="h-9 w-9 rounded-xl ring-2 ring-transparent transition-all duration-300 group-hover:ring-primary/20 group-data-[state=open]:ring-primary/30">
                <AvatarFallback className="rounded-xl bg-gradient-to-br from-primary to-primary/80 text-xs font-bold text-primary-foreground shadow-inner">
                  {initials}
                </AvatarFallback>
              </Avatar>

              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary">
                  {user.name}
                </span>
                <span className="truncate text-xs text-muted-foreground transition-colors group-hover:text-foreground/70">
                  {user.email}
                </span>
              </div>

              {/* Animated ellipsis that rotates when the menu opens */}
              <EllipsisVerticalIcon className="ml-auto size-4 text-muted-foreground transition-transform duration-300 group-data-[state=open]:rotate-90 group-data-[state=open]:text-primary" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            className="w-(--radix-dropdown-menu-trigger-width) min-w-64 rounded-xl border-border/40 bg-background/95 p-2 shadow-2xl shadow-black/10 backdrop-blur-md"
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={8}
          >
            <DropdownMenuLabel className="px-2 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Switch Role
            </DropdownMenuLabel>

            <DropdownMenuGroup className="flex flex-col gap-1 mt-1">
              <DropdownMenuItem
                onClick={() => handleRoleSwitch("admin")}
                className={`cursor-pointer rounded-lg px-3 py-2.5 transition-all duration-200 ${role === "admin"
                    ? "bg-primary/10 text-primary focus:bg-primary/15 focus:text-primary"
                    : "text-muted-foreground hover:text-foreground focus:bg-muted/50"
                  }`}
              >
                <div className="flex w-full items-center gap-3">
                  <ShieldIcon className={`size-4 ${role === "admin" ? "text-primary" : ""}`} />
                  <span className={role === "admin" ? "font-medium" : "font-normal"}>Admin</span>

                  {role === "admin" && (
                    <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="ml-auto">
                      <Badge variant="outline" className="border-primary/20 bg-primary/10 text-[10px] font-bold text-primary">
                        Active
                      </Badge>
                    </motion.div>
                  )}
                </div>
              </DropdownMenuItem>

              <DropdownMenuItem
                onClick={() => handleRoleSwitch("viewer")}
                className={`cursor-pointer rounded-lg px-3 py-2.5 transition-all duration-200 ${role === "viewer"
                    ? "bg-primary/10 text-primary focus:bg-primary/15 focus:text-primary"
                    : "text-muted-foreground hover:text-foreground focus:bg-muted/50"
                  }`}
              >
                <div className="flex w-full items-center gap-3">
                  <EyeIcon className={`size-4 ${role === "viewer" ? "text-primary" : ""}`} />
                  <span className={role === "viewer" ? "font-medium" : "font-normal"}>Viewer</span>

                  {role === "viewer" && (
                    <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="ml-auto">
                      <Badge variant="outline" className="border-primary/20 bg-primary/10 text-[10px] font-bold text-primary">
                        Active
                      </Badge>
                    </motion.div>
                  )}
                </div>
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}