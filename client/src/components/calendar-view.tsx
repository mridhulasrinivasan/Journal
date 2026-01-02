import { useState } from "react";
import { ChevronLeft, ChevronRight, Feather } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths, isToday } from "date-fns";
import type { JournalEntry } from "@shared/schema";

interface CalendarViewProps {
  entries: JournalEntry[];
  selectedDate: Date;
  onDateSelect: (date: Date) => void;
  writingDays?: string[];
}

export function CalendarView({ entries, selectedDate, onDateSelect, writingDays = [] }: CalendarViewProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const startDayOfWeek = monthStart.getDay();
  const paddingDays = Array(startDayOfWeek).fill(null);

  const hasEntry = (date: Date) => {
    const dateStr = format(date, "yyyy-MM-dd");
    return writingDays.includes(dateStr) || entries.some(e => e.date === dateStr);
  };

  const getEntryForDate = (date: Date) => {
    const dateStr = format(date, "yyyy-MM-dd");
    return entries.find(e => e.date === dateStr);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-medium text-foreground">
          {format(currentMonth, "MMMM yyyy")}
        </h2>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
            data-testid="button-prev-month"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
            data-testid="button-next-month"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1">
        {["S", "M", "T", "W", "T", "F", "S"].map((day, i) => (
          <div
            key={i}
            className="text-center text-xs font-medium text-muted-foreground py-2"
          >
            {day}
          </div>
        ))}

        {paddingDays.map((_, i) => (
          <div key={`pad-${i}`} className="aspect-square" />
        ))}

        {days.map((day) => {
          const entry = getEntryForDate(day);
          const hasWritten = hasEntry(day);
          const isSelected = isSameDay(day, selectedDate);
          const isCurrentDay = isToday(day);

          return (
            <button
              key={day.toISOString()}
              onClick={() => onDateSelect(day)}
              data-testid={`button-day-${format(day, "yyyy-MM-dd")}`}
              className={cn(
                "aspect-square rounded-xl flex flex-col items-center justify-center relative transition-all duration-200",
                "hover:bg-accent hover:scale-105",
                isSelected && "bg-primary/10 ring-2 ring-primary",
                isCurrentDay && !isSelected && "ring-1 ring-amber-400/50",
                !isSameMonth(day, currentMonth) && "opacity-30"
              )}
            >
              <span className={cn(
                "text-sm",
                isSelected && "font-semibold text-primary",
                isCurrentDay && !isSelected && "text-amber-500 dark:text-amber-400 font-medium"
              )}>
                {format(day, "d")}
              </span>
              {hasWritten && (
                <div className="absolute bottom-1.5">
                  <Feather className="h-2.5 w-2.5 text-amber-500 dark:text-amber-400" />
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
