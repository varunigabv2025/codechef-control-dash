import { Bell, Command, Search} from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { ContestSwitcher } from "./contest-switcher";
import { useContest } from "@/lib/contest-store";
import { cn } from "@/lib/utils";
import { useTheme } from "@/lib/theme-provider";
import { Moon, Sun } from "lucide-react";
import {
  Sparkles,
 
  User,
  
  ClipboardList,
  BarChart3,
} from "lucide-react";
import { Link } from "@tanstack/react-router";
import {
  LogOut,
} from "lucide-react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";


import { ScrollArea } from "@/components/ui/scroll-area";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export function TopNavbar() {
  function Shortcut({
  keys,
  action,
}: {
  keys: string;
  action: string;
}) 
{
  return (
    <div className="flex items-center justify-between rounded-lg border border-border px-4 py-3">

      <span>{action}</span>

      <kbd className="rounded-md border bg-muted px-2 py-1 text-xs font-semibold">

        {keys}

      </kbd>

    </div>
  );
}
function Feature({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="flex items-center gap-4 rounded-lg border border-border p-4 transition hover:bg-accent">

      <div className="rounded-lg bg-primary/10 p-2 text-primary">
        {icon}
      </div>

      <div>

        <p className="font-semibold">
          {title}
        </p>

        <p className="text-sm text-muted-foreground">
          {desc}
        </p>

      </div>

    </div>
  );
}
  const { active } = useContest();
  const { theme, toggleTheme } = useTheme();
  const statusColor =
    active.status === "live"
      ? "bg-success/15 text-success ring-success/30"
      : active.status === "upcoming"
        ? "bg-warning/15 text-warning ring-warning/30"
        : "bg-muted/40 text-muted-foreground ring-border";

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-border/60 bg-background/85 px-3 backdrop-blur-md sm:px-5">
      <SidebarTrigger className="h-8 w-8 shrink-0 text-muted-foreground hover:text-foreground" />
      <div className="hidden sm:block">
        <ContestSwitcher />
      </div>
      <div
        className={cn(
          "hidden items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider ring-1 md:inline-flex",
          statusColor,
        )}
      >
        {active.status === "live" && <span className="live-dot h-1.5 w-1.5 rounded-full bg-success" />}
        {active.status}
      </div>

<div className="ml-auto flex items-center gap-3">

  {/* Explore Features */}

  <Dialog>

    <DialogTrigger asChild>

      <Button
        variant="outline"
        className="hidden lg:flex items-center gap-2 border-primary/20 bg-primary/5 hover:bg-primary/10"
      >
        <Sparkles className="h-4 w-4 text-yellow-500" />
        Explore
      </Button>

    </DialogTrigger>

    <DialogContent className="sm:max-w-xl">

      <DialogHeader>

        <DialogTitle className="flex items-center gap-2">

          🚀 Explore Dashboard Features

        </DialogTitle>

      </DialogHeader>

      <p className="text-sm text-muted-foreground">

        Welcome to CodeChef Control. Here are the major features available in this dashboard.

      </p>

      <div className="mt-6 space-y-4">

        <Feature
          icon={<Command className="h-4 w-4" />}
          title="Command Palette"
          desc="Press Ctrl + K to quickly navigate to any page."
        />

        <Feature
          icon={<Moon className="h-4 w-4" />}
          title="Theme Toggle"
          desc="Switch between Dark and Light themes."
        />

        <Feature
          icon={<Bell className="h-4 w-4" />}
          title="Notifications"
          desc="View contest activity and important updates."
        />

        <Feature
          icon={<User className="h-4 w-4" />}
          title="Profile Menu"
          desc="Profile, Audit Log, Keyboard Shortcuts and Sign Out."
        />

        <Feature
          icon={<BarChart3 className="h-4 w-4" />}
          title="Analytics"
          desc="Interactive contest statistics and insights."
        />

        <Feature
          icon={<ClipboardList className="h-4 w-4" />}
          title="Audit Log"
          desc="Track every important administrative action."
        />

      </div>

      <div className="mt-6 rounded-lg border border-primary/20 bg-primary/5 p-4">

        💡 <strong>Quick Tip:</strong>

        <br />

        Press <strong>Ctrl + K</strong> anytime to instantly search pages and navigate across the dashboard.

      </div>

    </DialogContent>

  </Dialog>    
        <DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button
      variant="ghost"
      size="icon"
      className="relative h-9 w-9 text-muted-foreground hover:text-foreground"
    >
      <Bell className="h-4 w-4" />

      <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
    </Button>
  </DropdownMenuTrigger>

  <DropdownMenuContent
    align="end"
    className="w-80"
  >
    <DropdownMenuLabel>
      Notifications
    </DropdownMenuLabel>

    <DropdownMenuSeparator />

    <ScrollArea className="h-72">
      <DropdownMenuItem>
        ✅ New submission accepted
        <span className="ml-auto text-xs text-muted-foreground">
          2m
        </span>
      </DropdownMenuItem>

      <DropdownMenuItem>
        🏆 Leaderboard updated
        <span className="ml-auto text-xs text-muted-foreground">
          8m
        </span>
      </DropdownMenuItem>

      <DropdownMenuItem>
        ⚡ Judge queue increased
        <span className="ml-auto text-xs text-muted-foreground">
          12m
        </span>
      </DropdownMenuItem>

      <DropdownMenuItem>
        🖥 Worker node restarted
        <span className="ml-auto text-xs text-muted-foreground">
          18m
        </span>
      </DropdownMenuItem>

      <DropdownMenuItem>
        ❄ Contest frozen
        <span className="ml-auto text-xs text-muted-foreground">
          30m
        </span>
      </DropdownMenuItem>
    </ScrollArea>

    <DropdownMenuSeparator />

    <DropdownMenuItem className="justify-center font-medium">
      View all notifications
    </DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
<Button
  variant="ghost"
  size="icon"
  onClick={toggleTheme}
  className="h-9 w-9 text-muted-foreground hover:text-foreground"
>
  {theme === "dark" ? (
    <Sun className="h-4 w-4" />
  ) : (
    <Moon className="h-4 w-4" />
  )}
</Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="ml-1 grid h-9 w-9 place-items-center rounded-full ring-1 ring-border/70 hover:ring-primary/40">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-primary/15 text-[11px] font-semibold text-primary">AK</AvatarFallback>
              </Avatar>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              <div className="text-sm font-medium">Ananya Kapoor</div>
              <div className="text-xs text-muted-foreground">Contest Director</div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
<DropdownMenuItem asChild>
  <Link to="/profile">
    Profile
  </Link>
</DropdownMenuItem>

<DropdownMenuItem asChild>
  <Link to="/audit-log">
    Audit Log
  </Link>
</DropdownMenuItem>

<Dialog>

  <DialogTrigger asChild>

    <DropdownMenuItem
      onSelect={(e) => e.preventDefault()}
    >
      Keyboard Shortcuts
    </DropdownMenuItem>

  </DialogTrigger>

  <DialogContent className="sm:max-w-lg">

    <DialogHeader>

      <DialogTitle>
        ⌨ Keyboard Shortcuts
      </DialogTitle>

    </DialogHeader>

    <div className="space-y-4">

      <Shortcut
        keys="Ctrl + K"
        action="Open Command Palette"
      />

      <Shortcut
        keys="Ctrl + B"
        action="Toggle Sidebar"
      />

      <Shortcut
        keys="Esc"
        action="Close Dialog"
      />

      <Shortcut
        keys="Enter"
        action="Select Item"
      />

      <Shortcut
        keys="↑ ↓"
        action="Navigate Results"
      />

    </div>

    <div className="mt-6 rounded-lg border border-border bg-muted/30 p-4 text-sm text-muted-foreground">

      💡 Tip

      <br />

      Press <strong>Ctrl + K</strong> anytime to quickly navigate anywhere in the dashboard.

    </div>

  </DialogContent>

</Dialog>           <DropdownMenuSeparator />
<AlertDialog>

  <AlertDialogTrigger asChild>

    <DropdownMenuItem
      onSelect={(e) => e.preventDefault()}
    >
      <LogOut className="mr-2 h-4 w-4" />
      Sign Out
    </DropdownMenuItem>

  </AlertDialogTrigger>

  <AlertDialogContent>

    <AlertDialogHeader>

      <AlertDialogTitle>
        Sign Out
      </AlertDialogTitle>

      <AlertDialogDescription>
        Are you sure you want to sign out of CodeChef Control?
      </AlertDialogDescription>

    </AlertDialogHeader>

    <AlertDialogFooter>

      <AlertDialogCancel>
        Cancel
      </AlertDialogCancel>

      <AlertDialogAction
        onClick={() => toast.success("Signed out successfully")}
      >
        Sign Out
      </AlertDialogAction>

    </AlertDialogFooter>

  </AlertDialogContent>

</AlertDialog>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
