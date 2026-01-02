import { cn } from "@/lib/utils";
import type { MoodType } from "@shared/schema";
import { Sparkles, Smile, Meh, Frown, CloudRain } from "lucide-react";

interface MoodSelectorProps {
  selected?: MoodType;
  onSelect: (mood: MoodType) => void;
  size?: "sm" | "md" | "lg";
}

const moodConfig: Record<MoodType, { icon: typeof Sparkles; label: string; color: string; bgColor: string }> = {
  great: {
    icon: Sparkles,
    label: "Great",
    color: "text-amber-500 dark:text-amber-400",
    bgColor: "bg-amber-100 dark:bg-amber-900/30",
  },
  good: {
    icon: Smile,
    label: "Good",
    color: "text-emerald-500 dark:text-emerald-400",
    bgColor: "bg-emerald-100 dark:bg-emerald-900/30",
  },
  okay: {
    icon: Meh,
    label: "Okay",
    color: "text-blue-500 dark:text-blue-400",
    bgColor: "bg-blue-100 dark:bg-blue-900/30",
  },
  low: {
    icon: Frown,
    label: "Low",
    color: "text-orange-500 dark:text-orange-400",
    bgColor: "bg-orange-100 dark:bg-orange-900/30",
  },
  bad: {
    icon: CloudRain,
    label: "Bad",
    color: "text-slate-500 dark:text-slate-400",
    bgColor: "bg-slate-100 dark:bg-slate-800/50",
  },
};

export function MoodSelector({ selected, onSelect, size = "md" }: MoodSelectorProps) {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-12 h-12",
    lg: "w-14 h-14",
  };

  const iconSizes = {
    sm: "h-4 w-4",
    md: "h-5 w-5",
    lg: "h-6 w-6",
  };

  return (
    <div className="flex items-center gap-2 flex-wrap">
      {(Object.keys(moodConfig) as MoodType[]).map((mood) => {
        const config = moodConfig[mood];
        const Icon = config.icon;
        const isSelected = selected === mood;

        return (
          <button
            key={mood}
            onClick={() => onSelect(mood)}
            data-testid={`button-mood-${mood}`}
            className={cn(
              "rounded-full flex items-center justify-center transition-all duration-300",
              sizeClasses[size],
              isSelected
                ? cn(config.bgColor, config.color, "ring-2 ring-offset-2 ring-offset-background", 
                    mood === "great" ? "ring-amber-400" : 
                    mood === "good" ? "ring-emerald-400" :
                    mood === "okay" ? "ring-blue-400" :
                    mood === "low" ? "ring-orange-400" : "ring-slate-400",
                    "scale-110 shadow-lg"
                  )
                : "bg-muted/50 text-muted-foreground hover:bg-muted hover:scale-105"
            )}
          >
            <Icon className={iconSizes[size]} />
          </button>
        );
      })}
    </div>
  );
}

export function MoodBadge({ mood, size = "sm" }: { mood?: MoodType; size?: "sm" | "md" }) {
  if (!mood) return null;
  
  const config = moodConfig[mood];
  const Icon = config.icon;

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1",
        config.bgColor,
        config.color,
        size === "sm" ? "text-xs" : "text-sm"
      )}
    >
      <Icon className={size === "sm" ? "h-3 w-3" : "h-4 w-4"} />
      <span className="font-medium">{config.label}</span>
    </div>
  );
}
