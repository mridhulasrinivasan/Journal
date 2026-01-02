import { Card, CardContent } from "@/components/ui/card";
import { Flame, TrendingUp, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";
import type { StreakData } from "@shared/schema";

interface StreakWidgetProps {
  streakData: StreakData;
}

export function StreakWidget({ streakData }: StreakWidgetProps) {
  const { currentStreak, longestStreak, totalEntries } = streakData;

  const getEncouragingMessage = () => {
    if (currentStreak === 0) return "Start writing today!";
    if (currentStreak === 1) return "Great start! Keep it going.";
    if (currentStreak < 7) return "You're building momentum!";
    if (currentStreak < 14) return "A week of reflection!";
    if (currentStreak < 30) return "Incredible dedication!";
    return "You're a journaling master!";
  };

  return (
    <Card className="overflow-visible bg-gradient-to-br from-amber-50/50 to-orange-50/50 dark:from-amber-950/20 dark:to-orange-950/20 border-amber-200/50 dark:border-amber-800/30">
      <CardContent className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className={cn(
            "p-2.5 rounded-xl",
            currentStreak > 0 
              ? "bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-lg shadow-amber-500/25" 
              : "bg-muted text-muted-foreground"
          )}>
            <Flame className="h-6 w-6" />
          </div>
          <div>
            <div className="text-3xl font-bold text-foreground">
              {currentStreak}
            </div>
            <div className="text-sm text-muted-foreground">day streak</div>
          </div>
        </div>

        <p className="text-sm text-amber-700 dark:text-amber-300 mb-4 font-medium">
          {getEncouragingMessage()}
        </p>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
            <div>
              <div className="text-sm font-semibold">{longestStreak}</div>
              <div className="text-xs text-muted-foreground">best streak</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-muted-foreground" />
            <div>
              <div className="text-sm font-semibold">{totalEntries}</div>
              <div className="text-xs text-muted-foreground">entries</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
