import { NavLink } from "react-router-dom";
import { ROUTES } from "@/shared/config/routes";
import { Button } from "@/shared/ui";
import { useUiStore } from "@/stores/ui.store";
import { cn } from "@/shared/lib/cn";

export function Topbar() {
  const openCreateDeal = useUiStore((state) => state.openCreateDeal);

  return (
    <header className="border-b border-[rgb(var(--color-border))] bg-[rgb(var(--color-surface))]">
      <div className="flex h-14 items-center gap-6 px-4 md:px-6">
        <div className="flex items-center gap-2 text-base font-bold tracking-tight">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-[rgb(var(--color-accent))] text-sm text-[rgb(var(--color-accent-foreground))]">
            P
          </div>
          Pipeflow
        </div>

        <nav className="flex items-center gap-1">
          <NavLink
            to={ROUTES.board}
            end
            className={({ isActive }) =>
              cn(
                "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                isActive ? "bg-black/5 text-[rgb(var(--color-text))]" : "text-[rgb(var(--color-text-muted))] hover:bg-black/5"
              )
            }
          >
            Board
          </NavLink>
          <NavLink
            to={ROUTES.contacts}
            className={({ isActive }) =>
              cn(
                "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                isActive ? "bg-black/5 text-[rgb(var(--color-text))]" : "text-[rgb(var(--color-text-muted))] hover:bg-black/5"
              )
            }
          >
            Contacts
          </NavLink>
        </nav>

        <Button size="sm" className="ml-auto" onClick={() => openCreateDeal("new")}>
          + New deal
        </Button>
      </div>
    </header>
  );
}
