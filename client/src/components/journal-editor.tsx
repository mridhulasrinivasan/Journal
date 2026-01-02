import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { RichTextEditor } from "./rich-text-editor";
import { MoodSelector } from "./mood-selector";
import { Save, X, Check } from "lucide-react";
import { format } from "date-fns";
import type { JournalEntry, MoodType, InsertJournalEntry } from "@shared/schema";
import { cn } from "@/lib/utils";

interface JournalEditorProps {
  entry?: JournalEntry;
  selectedDate: Date;
  onSave: (entry: InsertJournalEntry) => void;
  onCancel?: () => void;
  isSaving?: boolean;
}

export function JournalEditor({ entry, selectedDate, onSave, onCancel, isSaving }: JournalEditorProps) {
  const [title, setTitle] = useState(entry?.title || "");
  const [content, setContent] = useState(entry?.content || "");
  const [mood, setMood] = useState<MoodType | undefined>(entry?.mood ?? undefined);
  const [hasChanges, setHasChanges] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);

  useEffect(() => {
    if (entry) {
      setTitle(entry.title);
      setContent(entry.content);
      setMood(entry.mood ?? undefined);
      setHasChanges(false);
    } else {
      setTitle("");
      setContent("");
      setMood(undefined);
      setHasChanges(false);
    }
  }, [entry, selectedDate]);

  const countWords = (text: string) => {
    const stripped = text.replace(/<[^>]*>/g, " ");
    const words = stripped.trim().split(/\s+/).filter(w => w.length > 0);
    return words.length;
  };

  const handleContentChange = useCallback((newContent: string) => {
    setContent(newContent);
    setHasChanges(true);
  }, []);

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
    setHasChanges(true);
  };

  const handleMoodSelect = (selectedMood: MoodType) => {
    setMood(selectedMood);
    setHasChanges(true);
  };

  const handleSave = () => {
    const wordCount = countWords(content);
    onSave({
      title: title || `Entry for ${format(selectedDate, "MMMM d, yyyy")}`,
      content,
      mood: mood || null,
      date: format(selectedDate, "yyyy-MM-dd"),
      wordCount,
    });
    setHasChanges(false);
    setLastSaved(new Date());
  };

  const wordCount = countWords(content);
  const formattedDate = format(selectedDate, "EEEE, MMMM d, yyyy");

  return (
    <Card className="flex flex-col h-full overflow-hidden">
      <div className="p-5 border-b border-border space-y-4">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div className="flex-1 min-w-[200px]">
            <Input
              value={title}
              onChange={handleTitleChange}
              placeholder="Give this entry a title..."
              data-testid="input-entry-title"
              className="text-xl font-medium border-0 px-0 h-auto focus-visible:ring-0 placeholder:text-muted-foreground/50"
            />
            <p className="text-sm text-muted-foreground mt-1">{formattedDate}</p>
          </div>
          
          <div className="flex items-center gap-2">
            {onCancel && (
              <Button
                variant="ghost"
                size="icon"
                onClick={onCancel}
                data-testid="button-cancel-entry"
              >
                <X className="h-4 w-4" />
              </Button>
            )}
            <Button
              onClick={handleSave}
              disabled={isSaving || !hasChanges}
              data-testid="button-save-entry"
              className={cn(
                "transition-all",
                hasChanges && "bg-amber-500 hover:bg-amber-600 text-white"
              )}
            >
              {isSaving ? (
                <span className="flex items-center gap-2">
                  <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Saving...
                </span>
              ) : lastSaved && !hasChanges ? (
                <span className="flex items-center gap-2">
                  <Check className="h-4 w-4" />
                  Saved
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Save className="h-4 w-4" />
                  Save
                </span>
              )}
            </Button>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div>
            <p className="text-xs text-muted-foreground mb-2">How are you feeling?</p>
            <MoodSelector selected={mood} onSelect={handleMoodSelect} size="md" />
          </div>
        </div>
      </div>

      <div className="flex-1 min-h-0">
        <RichTextEditor
          content={content}
          onChange={handleContentChange}
          placeholder="What's on your mind today? Start writing..."
        />
      </div>

      <div className="p-3 border-t border-border bg-muted/30 flex items-center justify-between text-xs text-muted-foreground">
        <span>{wordCount} {wordCount === 1 ? "word" : "words"}</span>
        {lastSaved && (
          <span>Last saved {format(lastSaved, "h:mm a")}</span>
        )}
      </div>
    </Card>
  );
}
