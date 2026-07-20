"use client";

import { EllipsisVerticalIcon } from "lucide-react";

import { ProgressLink } from "@/components/navigation-progress";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type ActionItem = {
  label: string;
  destructive?: boolean;
  href?: string;
  onSelect?: () => void;
};

const defaultActions: ActionItem[] = [
  { label: "Edit" },
  { label: "View" },
  { label: "Delete", destructive: true },
];

export function TableRowActions({
  actions = defaultActions,
}: {
  actions?: ActionItem[];
}) {
  const regularActions = actions.filter((action) => !action.destructive);
  const destructiveActions = actions.filter((action) => action.destructive);

  return (
    <div className="flex justify-end">
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="ghost"
              className="flex size-8 text-muted-foreground data-open:bg-muted"
              size="icon"
            />
          }
        >
          <EllipsisVerticalIcon />
          <span className="sr-only">Buka menu</span>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-32">
          {regularActions.map((action) => (
            <DropdownMenuItem
              key={action.label}
              onClick={action.onSelect}
              render={
                action.href ? <ProgressLink href={action.href} /> : undefined
              }
            >
              {action.label}
            </DropdownMenuItem>
          ))}
          {destructiveActions.length ? <DropdownMenuSeparator /> : null}
          {destructiveActions.map((action) => (
            <DropdownMenuItem
              key={action.label}
              variant="destructive"
              onClick={action.onSelect}
            >
              {action.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
