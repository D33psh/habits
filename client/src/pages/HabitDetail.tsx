import { useParams } from 'wouter';
import { useHabits } from '@/hooks/useHabits';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useLocation } from 'wouter';
import { ArrowLeft, Check, X } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function HabitDetail() {
  const { id } = useParams<{ id: string }>();
  const [, setLocation] = useLocation();
  const { habits, toggleHabitDay, getHabitStats, getAdaptationSuggestion } = useHabits();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const habit = habits.find((h) => h.id === id);
  if (!habit) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center">
        <p className="text-muted-foreground mb-4">Hábito não encontrado</p>
        <Button onClick={() => setLocation('/')}>Voltar ao Dashboard</Button>
      </div>
    );
  }

  const stats30 = getHabitStats(id, 30);
  const stats7 = getHabitStats(id, 7);
  const suggestion = getAdaptationSuggestion(id);

  // Get last 30 days
  const today = new Date();
  const days = [];
  for (let i = 29; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];
    const record = habit.records.find((r) => r.date === dateStr);
    days.push({
      date: dateStr,
      completed: record?.completed || false,
      dayOfWeek: date.toLocaleDateString('pt-BR', { weekday: 'short' }).charAt(0),
    });
  }

  const handleToggleDay = (date: string, completed: boolean) => {
    toggleHabitDay(id, date, !completed);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container py-4 flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setLocation('/')}
            className="gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar
          </Button>
          <h1 className="text-xl font-bold text-foreground">{habit.name}</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-8 space-y-6">
        {/* Purpose */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Propósito</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-foreground">{habit.purpose}</p>
          </CardContent>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Últimos 7 dias</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-3xl font-bold text-primary">{stats7?.percentage || 0}%</p>
              <p className="text-sm text-muted-foreground">
                {stats7?.completed || 0} de {stats7?.expectedInPeriod || 0} esperados
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Últimos 30 dias</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-3xl font-bold text-accent">{stats30?.percentage || 0}%</p>
              <p className="text-sm text-muted-foreground">
                {stats30?.completed || 0} completados
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Adaptation Suggestion */}
        {suggestion && (
          <Card className={`border-2 ${
            suggestion.type === 'reduce'
              ? 'border-accent'
              : suggestion.type === 'increase'
              ? 'border-primary'
              : 'border-border'
          }`}>
            <CardHeader>
              <CardTitle className="text-base">
                {suggestion.type === 'reduce'
                  ? 'Sugestão de Ajuste'
                  : suggestion.type === 'increase'
                  ? 'Parabéns!'
                  : 'Você está no caminho certo'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-foreground">{suggestion.message}</p>
              {suggestion.suggestedFrequency && (
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => {
                    // TODO: Implement frequency update
                  }}
                >
                  Ajustar para {suggestion.suggestedFrequency}x por semana
                </Button>
              )}
            </CardContent>
          </Card>
        )}

        {/* Calendar */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Histórico (últimos 30 dias)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-2">
              {days.map((day) => (
                <button
                  key={day.date}
                  onClick={() => handleToggleDay(day.date, day.completed)}
                  className={`aspect-square rounded-lg border-2 flex items-center justify-center transition-all hover:scale-110 active:scale-95 ${
                    day.completed
                      ? 'bg-primary border-primary text-primary-foreground'
                      : 'bg-muted border-border text-muted-foreground hover:border-primary/50'
                  }`}
                  title={day.date}
                >
                  {day.completed ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <span className="text-xs font-semibold">{day.dayOfWeek}</span>
                  )}
                </button>
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-4">
              Clique para marcar/desmarcar um dia
            </p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
