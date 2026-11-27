/** 023 FR-020: the Yuii button in the rail / side-panel footer: replay from the start or a chapter. */
import { Question } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import type { PanelActionProps } from "@/app/shell/registry";
import { useUiMode } from "@/app/uiMode";
import { CHAPTERS } from "./steps";
import { startTour } from "./store";

export function TourButton({ variant = "full" }: PanelActionProps) {
  const { mode } = useUiMode();
  return (
    <DropdownMenu>
      <Tooltip>
        <TooltipTrigger asChild>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="size-8" aria-label="Tour with Yuii" data-tour="tour-button">
              <Question size={20} weight="bold" aria-hidden />
            </Button>
          </DropdownMenuTrigger>
        </TooltipTrigger>
        <TooltipContent side={variant === "icon" ? "right" : "top"}>Help: tour with Yuii</TooltipContent>
      </Tooltip>
      <DropdownMenuContent side={variant === "icon" ? "right" : "top"} align={variant === "icon" ? "end" : "start"} className="min-w-52">
        <DropdownMenuItem onSelect={() => startTour()}>Start from the beginning</DropdownMenuItem>
        <DropdownMenuSeparator />
        {CHAPTERS.map((c) => (
          <DropdownMenuItem key={c.id} onSelect={() => startTour(c.id)}>
            {(mode === "simple" && c.simpleName) || c.name}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
