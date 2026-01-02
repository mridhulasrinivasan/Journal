import { useState, useMemo } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CalendarView } from "@/components/calendar-view";
import { StreakWidget } from "@/components/streak-widget";
import { EntryCard, EntryCardSkeleton } from "@/components/entry-card";
import { JournalEditor } from "@/components/journal-editor";
import { ThemeToggle } from "@/components/theme-toggle";
import { Plus, BookOpen, Coffee, Feather, Menu, X } from "lucide-react";
import { format, parseISO, startOfToday } from "date-fns";
import type { JournalEntry, InsertJournalEntry, StreakData } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

export default function Home() {
  const [selectedDate, setSelectedDate] = useState<Date>(startOfToday());
  const [isEditing, setIsEditing] = useState(false);
  const [editingEntry, setEditingEntry] = useState<JournalEntry | undefined>();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { toast } = useToast();

  const { data: entries = [], isLoading: entriesLoading } = useQuery<JournalEntry[]>({
    queryKey: ["/api/entries"],
  });

  const { data: streakData, isLoading: streakLoading } = useQuery<StreakData>({
    queryKey: ["/api/streak"],
  });

  const createMutation = useMutation({
    mutationFn: (entry: InsertJournalEntry) => apiRequest("POST", "/api/entries", entry),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/entries"] });
      queryClient.invalidateQueries({ queryKey: ["/api/streak"] });
      toast({
        title: "Entry saved",
        description: "Your journal entry has been saved successfully.",
      });
      setIsEditing(false);
      setEditingEntry(undefined);
    },
    onError: () => {
      toast({
        title: "Error saving entry",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, entry }: { id: string; entry: InsertJournalEntry }) =>
      apiRequest("PATCH", `/api/entries/${id}`, entry),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/entries"] });
      queryClient.invalidateQueries({ queryKey: ["/api/streak"] });
      toast({
        title: "Entry updated",
        description: "Your journal entry has been updated.",
      });
      setIsEditing(false);
      setEditingEntry(undefined);
    },
    onError: () => {
      toast({
        title: "Error updating entry",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSave = (entry: InsertJournalEntry) => {
    if (editingEntry) {
      updateMutation.mutate({ id: editingEntry.id, entry });
    } else {
      createMutation.mutate(entry);
    }
  };

  const handleNewEntry = () => {
    setEditingEntry(undefined);
    setIsEditing(true);
  };

  const handleEditEntry = (entry: JournalEntry) => {
    setEditingEntry(entry);
    setSelectedDate(parseISO(entry.date));
    setIsEditing(true);
  };

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    const dateStr = format(date, "yyyy-MM-dd");
    const existingEntry = entries.find(e => e.date === dateStr);
    if (existingEntry) {
      handleEditEntry(existingEntry);
    } else {
      setEditingEntry(undefined);
      setIsEditing(true);
    }
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditingEntry(undefined);
  };

  const writingDays = useMemo(() => entries.map(e => e.date), [entries]);

  const recentEntries = useMemo(() => {
    return [...entries]
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, 10);
  }, [entries]);

  const defaultStreakData: StreakData = {
    currentStreak: 0,
    longestStreak: 0,
    totalEntries: 0,
    writingDays: [],
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="absolute inset-0 bg-gradient-to-br from-amber-50/30 via-transparent to-orange-50/20 dark:from-amber-950/10 dark:via-transparent dark:to-orange-950/10 pointer-events-none" />
      
      <div className="relative z-10 flex h-screen overflow-hidden">
        <aside className={cn(
          "w-80 border-r border-border bg-sidebar/80 backdrop-blur-sm flex-shrink-0 flex flex-col",
          "fixed inset-y-0 left-0 z-50 lg:relative lg:translate-x-0 transition-transform duration-300",
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        )}>
          <div className="p-6 border-b border-sidebar-border">
            <div className="flex items-center justify-between gap-2 mb-1">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-lg shadow-amber-500/25">
                  <Coffee className="h-5 w-5" />
                </div>
                <div>
                  <h1 className="text-lg font-semibold text-foreground">Nightcap</h1>
                  <p className="text-xs text-muted-foreground">Your journal sanctuary</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                onClick={() => setMobileMenuOpen(false)}
                data-testid="button-close-menu"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            <CalendarView
              entries={entries}
              selectedDate={selectedDate}
              onDateSelect={handleDateSelect}
              writingDays={writingDays}
            />

            <StreakWidget streakData={streakData || defaultStreakData} />
          </div>

          <div className="p-4 border-t border-sidebar-border">
            <Button
              onClick={handleNewEntry}
              className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white shadow-lg shadow-amber-500/25"
              data-testid="button-new-entry"
            >
              <Plus className="h-4 w-4 mr-2" />
              New Entry
            </Button>
          </div>
        </aside>

        {mobileMenuOpen && (
          <div 
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}

        <main className="flex-1 flex flex-col min-w-0">
          <header className="h-16 border-b border-border bg-background/80 backdrop-blur-sm flex items-center justify-between gap-4 px-6 flex-shrink-0">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                onClick={() => setMobileMenuOpen(true)}
                data-testid="button-open-menu"
              >
                <Menu className="h-5 w-5" />
              </Button>
              <div className="flex items-center gap-2">
                <Feather className="h-5 w-5 text-amber-500" />
                <h2 className="text-lg font-medium text-foreground">
                  {isEditing 
                    ? (editingEntry ? "Edit Entry" : "New Entry")
                    : "Recent Entries"
                  }
                </h2>
              </div>
            </div>
            <ThemeToggle />
          </header>

          <div className="flex-1 overflow-y-auto p-6">
            {isEditing ? (
              <div className="max-w-4xl mx-auto h-full">
                <JournalEditor
                  entry={editingEntry}
                  selectedDate={selectedDate}
                  onSave={handleSave}
                  onCancel={handleCancelEdit}
                  isSaving={createMutation.isPending || updateMutation.isPending}
                />
              </div>
            ) : (
              <div className="max-w-4xl mx-auto">
                {entriesLoading ? (
                  <div className="grid gap-4">
                    {[1, 2, 3].map(i => (
                      <EntryCardSkeleton key={i} />
                    ))}
                  </div>
                ) : recentEntries.length > 0 ? (
                  <div className="grid gap-4">
                    {recentEntries.map(entry => (
                      <EntryCard
                        key={entry.id}
                        entry={entry}
                        onClick={() => handleEditEntry(entry)}
                        isSelected={editingEntry?.id === entry.id}
                      />
                    ))}
                  </div>
                ) : (
                  <Card className="overflow-visible">
                    <CardContent className="p-12 text-center">
                      <div className="inline-flex p-4 rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 mb-4">
                        <BookOpen className="h-8 w-8" />
                      </div>
                      <h3 className="text-xl font-medium text-foreground mb-2">
                        Start Your Journal
                      </h3>
                      <p className="text-muted-foreground mb-6 max-w-sm mx-auto">
                        Welcome to your personal sanctuary. Capture your thoughts, track your moods, 
                        and build a beautiful writing habit.
                      </p>
                      <Button
                        onClick={handleNewEntry}
                        className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white"
                        data-testid="button-first-entry"
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Write Your First Entry
                      </Button>
                    </CardContent>
                  </Card>
                )}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
