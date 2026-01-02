import { Card, CardContent } from "@/components/ui/card";
import { MoodBadge } from "./mood-selector";
import { format, parseISO } from "date-fns";
import type { JournalEntry } from "@shared/schema";
import { cn } from "@/lib/utils";

interface EntryCardProps {
  entry: JournalEntry;
  onClick?: () => void;
  isSelected?: boolean;
}

export function EntryCard({ entry, onClick, isSelected }: EntryCardProps) {
  const stripHtml = (html: string) => {
    const tmp = document.createElement("div");
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || "";
  };

  const preview = stripHtml(entry.content).slice(0, 150);
  const formattedDate = format(parseISO(entry.date), "EEEE, MMMM d");

  return (
    <Card
      className={cn(
        "cursor-pointer transition-all duration-300 overflow-visible",
        "hover-elevate active-elevate-2",
        isSelected && "ring-2 ring-primary"
      )}
      onClick={onClick}
      data-testid={`card-entry-${entry.id}`}
    >
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="font-medium text-foreground line-clamp-1 flex-1">
            {entry.title || "Untitled Entry"}
          </h3>
          {entry.mood && <MoodBadge mood={entry.mood} size="sm" />}
        </div>
        
        <p className="text-sm text-muted-foreground line-clamp-2 mb-3 leading-relaxed">
          {preview}
          {preview.length >= 150 && "..."}
        </p>

        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>{formattedDate}</span>
          {entry.wordCount !== null && entry.wordCount > 0 && (
            <span>{entry.wordCount} words</span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export function EntryCardSkeleton() {
  return (
    <Card className="overflow-visible">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3 mb-2">
          <div className="h-5 w-32 bg-muted rounded animate-pulse" />
          <div className="h-5 w-16 bg-muted rounded-full animate-pulse" />
        </div>
        <div className="space-y-2 mb-3">
          <div className="h-4 w-full bg-muted rounded animate-pulse" />
          <div className="h-4 w-3/4 bg-muted rounded animate-pulse" />
        </div>
        <div className="h-3 w-24 bg-muted rounded animate-pulse" />
      </CardContent>
    </Card>
  );
}
