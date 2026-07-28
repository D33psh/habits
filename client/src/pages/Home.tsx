import { useHabits } from '@/hooks/useHabits';
import { HabitCard } from '@/components/HabitCard';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import { Plus, Leaf } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Home() {
  const { habits, isLoaded, deleteHabit, getHabitStats } = useHabits();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || !isLoaded) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-breathe">
          <Leaf className="h-8 w-8 text-primary" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
        <div className="container py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img
              src="/manus-storage/logo-icon_1f4468cb.png"
              alt="HabitAdapt"
              className="h-8 w-8"
            />
            <h1 className="text-xl font-bold text-foreground">HabitAdapt</h1>
          </div>
          <Link href="/add">
            <Button size="sm" className="gap-2 hover:shadow-md">
              <Plus className="h-4 w-4" />
              Novo Hábito
            </Button>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-8">
        {/* Hero Section */}
        {habits.length === 0 ? (
          <div className="text-center py-12 space-y-6 animate-fadeInUp">
            <div className="flex justify-center">
              <img
                src="/manus-storage/hero-growth_f3461250.png"
                alt="Crescimento"
                className="h-48 w-auto rounded-lg shadow-lg hover:shadow-xl transition-shadow"
              />
            </div>
            <div className="space-y-2">
              <h2 className="text-3xl font-bold text-foreground">
                Bem-vindo ao HabitAdapt
              </h2>
              <p className="text-lg text-muted-foreground max-w-md mx-auto">
                Um sistema simples para acompanhar seus hábitos e entender o que funciona para você.
              </p>
            </div>
            <p className="text-sm text-muted-foreground">
              Sem metas agressivas. Sem punições. Apenas observação e adaptação.
            </p>
            <Link href="/add">
              <Button size="lg" className="gap-2 hover:shadow-lg">
                <Plus className="h-5 w-5" />
                Criar Primeiro Hábito
              </Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-6 animate-fadeInUp">
            {/* Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-card rounded-lg p-4 border border-border hover:shadow-md transition-shadow">
                <p className="text-sm text-muted-foreground">Hábitos Ativos</p>
                <p className="text-3xl font-bold text-primary mt-1">{habits.length}</p>
              </div>
              <div className="bg-card rounded-lg p-4 border border-border hover:shadow-md transition-shadow">
                <p className="text-sm text-muted-foreground">Média de Consistência</p>
                <p className="text-3xl font-bold text-accent mt-1">
                  {Math.round(
                    habits.reduce((sum, h) => {
                      const stats = getHabitStats(h.id, 7);
                      return sum + (stats?.percentage || 0);
                    }, 0) / Math.max(habits.length, 1)
                  )}%
                </p>
              </div>
              <div className="bg-card rounded-lg p-4 border border-border hover:shadow-md transition-shadow">
                <p className="text-sm text-muted-foreground">Registros Totais</p>
                <p className="text-3xl font-bold text-primary mt-1">
                  {habits.reduce((sum, h) => sum + h.records.length, 0)}
                </p>
              </div>
            </div>

            {/* Habits Grid */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground">Seus Hábitos</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {habits.map((habit, idx) => (
                  <div
                    key={habit.id}
                    style={{ animationDelay: `${idx * 50}ms` }}
                    className="animate-fadeInUp"
                  >
                    <HabitCard
                      habit={habit}
                      stats={getHabitStats(habit.id, 7)}
                      onDelete={deleteHabit}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
