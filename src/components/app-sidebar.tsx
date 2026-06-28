import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Trophy,
  Users,
  Puzzle,
  Send,
  Crown,
  Activity,
  BarChart3,
  Settings as SettingsIcon,
  Terminal,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

const items = [
  { title: "Overview", url: "/", icon: LayoutDashboard },
  { title: "Contests", url: "/contests", icon: Trophy },
  { title: "Participants", url: "/participants", icon: Users },
  { title: "Problems", url: "/problems", icon: Puzzle },
  { title: "Submissions", url: "/submissions", icon: Send },
  { title: "Leaderboard", url: "/leaderboard", icon: Crown },
  { title: "Operations", url: "/operations", icon: Activity },
  { title: "Analytics", url: "/analytics", icon: BarChart3 },
];

const bottom = [{ title: "Settings", url: "/settings", icon: SettingsIcon }];

export function AppSidebar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isActive = (url: string) => (url === "/" ? pathname === "/" : pathname.startsWith(url));

  return (
    <Sidebar collapsible="icon" className="border-r border-border/60">
      <SidebarHeader className="border-b border-border/60">
        <div className="flex items-center gap-2.5 px-2 py-3">
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary/15 ring-1 ring-primary/30">
            <Terminal className="h-4.5 w-4.5 text-primary" strokeWidth={2.25} />
          </div>
          <div className="min-w-0 group-data-[collapsible=icon]:hidden">
            <div className="truncate text-sm font-semibold leading-tight">CodeChef Control</div>
            <div className="truncate text-[11px] text-muted-foreground">Contest Operations</div>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="px-1">
        <SidebarGroup>
          <SidebarGroupLabel className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground/70">
            Workspace
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => {
                const active = isActive(item.url);
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild isActive={active} tooltip={item.title}>
                      <Link
                        to={item.url}
                        className={cn(
                          "relative flex items-center gap-2.5 rounded-md text-[13px] transition-colors",
                          active
                            ? "bg-primary/12 text-foreground"
                            : "text-muted-foreground hover:bg-foreground/5 hover:text-foreground",
                        )}
                      >
                        <span
                          className={cn(
                            "absolute left-0 top-1/2 h-4 -translate-y-1/2 rounded-r-full bg-primary transition-all duration-300",
                            active ? "w-[3px] opacity-100" : "w-0 opacity-0",
                          )}
                        />
                        <item.icon className="h-4 w-4 shrink-0" strokeWidth={2} />
                        <span className="truncate">{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-border/60">
        <SidebarMenu>
          {bottom.map((item) => {
            const active = isActive(item.url);
            return (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton asChild isActive={active} tooltip={item.title}>
                  <Link to={item.url} className="flex items-center gap-2.5 text-[13px] text-muted-foreground hover:text-foreground">
                    <item.icon className="h-4 w-4" />
                    <span>{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
