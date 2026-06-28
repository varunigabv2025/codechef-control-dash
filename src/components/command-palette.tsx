import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";

import {
  Home,
  BarChart3,
  Trophy,
  Users,
  FileCode,
  ClipboardList,
  Settings,
  User,
} from "lucide-react";

export function CommandPalette() {
  const [open, setOpen] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };

    document.addEventListener("keydown", down);

    return () => document.removeEventListener("keydown", down);
  }, []);

  const go = (path: string) => {
    navigate({ to: path });
    setOpen(false);
  };

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>

      <CommandInput placeholder="Search pages..." />

      <CommandList>

        <CommandEmpty>
          No results found.
        </CommandEmpty>

        <CommandGroup heading="Navigation">

          <CommandItem onSelect={() => go("/")}>
            <Home className="mr-2 h-4 w-4" />
            Dashboard
          </CommandItem>

          <CommandItem onSelect={() => go("/analytics")}>
            <BarChart3 className="mr-2 h-4 w-4" />
            Analytics
          </CommandItem>

          <CommandItem onSelect={() => go("/contests")}>
            <Trophy className="mr-2 h-4 w-4" />
            Contests
          </CommandItem>

          <CommandItem onSelect={() => go("/participants")}>
            <Users className="mr-2 h-4 w-4" />
            Participants
          </CommandItem>

          <CommandItem onSelect={() => go("/problems")}>
            <FileCode className="mr-2 h-4 w-4" />
            Problems
          </CommandItem>

          <CommandItem onSelect={() => go("/audit-log")}>
            <ClipboardList className="mr-2 h-4 w-4" />
            Audit Log
          </CommandItem>

          <CommandItem onSelect={() => go("/profile")}>
            <User className="mr-2 h-4 w-4" />
            Profile
          </CommandItem>

          <CommandItem onSelect={() => go("/settings")}>
            <Settings className="mr-2 h-4 w-4" />
            Settings
          </CommandItem>

        </CommandGroup>

      </CommandList>

    </CommandDialog>
  );
}