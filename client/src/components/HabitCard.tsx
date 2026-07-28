import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Habit } from '@/hooks/useHabits';
import { Trash2, ChevronRight } from 'lucide-react';
import { Link } from 'wouter';

interface HabitCardProps {
  habit: Habit;
  stats: {
    completed: number;
    total: number;
    percentage: number;
    expectedInPeriod: number;
    isUnderperforming: boolean;
    isOverperforming: boolean;
  } | null;
  onDelete: (id: string) => void;
}

export function HabitCard({ habit, stats, onDelete }: HabitCardProps) {
  const getProgressColor = () => {
    if (!stats) return 'bg-muted';
    if (stats.percentage >= 80) return 'bg-primary';
    if (stats.percentage >= 50) return 'bg-accent';
    return 'bg-accent/50';
  };

  return (
    <Link href={`/habit/${habit.id}`}>
      <Card className="cursor-pointer transition-all hover:shadow-md hover:scale-[1.02] active:scale-[0.98]">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <CardTitle className="text-lg">{habit.name}</CardTitle>
              <p className="text-sm text-muted-foreground mt-1">{habit.purpose}</p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onDelete(habit.id);
              }}
            >
              <Trash2 className="h-4 w-4 text-destructive" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {/* Progress Bar */}
          <div className="space-y-1">
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">Progresso (7 dias)</span>
              <span className="font-semibold text-foreground">{stats?.percentage || 0}%</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${getProgressColor()}`}
                style={{ width: `${stats?.percentage || 0}%` }}
              />
            </div>
          </div>

          {/* Stats */}
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">
              {stats?.completed || 0} de {stats?.expectedInPeriod || 0} esperados
            </span>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
