"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/app/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/app/components/ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/app/components/ui/tooltip";

type ModeToggleProps = {
  anchor?: React.RefObject<HTMLElement | null>;
};

export function ModeToggle({ anchor }: ModeToggleProps) {
  const { setTheme } = useTheme();

  return (
    <DropdownMenu modal={false}>
      <Tooltip>
        <TooltipTrigger
          render={
            <DropdownMenuTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className=" rounded bg-transparent shadow-[0_3px_6px_-2px_rgba(0,0,0,0.2)] dark:shadow-[0_3px_6px_-2px_rgba(255,255,255,0.12)] transition-all duration-200 hover:bg-accent/50 hover:text-orange-accent hover:scale-[1.03] active:translate-y-0.5"
                >
                  <Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />

                  <Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />

                  <span className="sr-only">Toggle theme</span>
                </Button>
              }
            />
          }
        />

        <TooltipContent className="font-semibold bg-foreground text-background [&>svg]:fill-foreground">
          Theme
        </TooltipContent>
      </Tooltip>

      <DropdownMenuContent
        anchor={anchor}
        align="end"
        side="bottom"
        sideOffset={4}
        className="w-32 font-semibold uppercase"
      >
        <DropdownMenuItem
          onClick={() => setTheme("light")}
          className="border-b hover:text-orange-accent"
        >
          Light
        </DropdownMenuItem>

        <DropdownMenuItem
          onClick={() => setTheme("dark")}
          className="border-b hover:text-orange-accent"
        >
          Dark
        </DropdownMenuItem>

        <DropdownMenuItem
          onClick={() => setTheme("system")}
          className="border-b hover:text-orange-accent"
        >
          System
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
