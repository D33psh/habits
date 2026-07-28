import { useState } from 'react';
import { useHabits } from '@/hooks/useHabits';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useLocation } from 'wouter';
import { ArrowLeft } from 'lucide-react';

export default function AddHabit() {
  const [, setLocation] = useLocation();
  const { addHabit } = useHabits();
  const [name, setName] = useState('');
  const [purpose, setPurpose] = useState('');
  const [frequency, setFrequency] = useState('3');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !purpose.trim()) return;

    setIsSubmitting(true);
    addHabit({
      name: name.trim(),
      purpose: purpose.trim(),
      frequency: parseInt(frequency),
      createdAt: new Date().toISOString(),
    });

    setTimeout(() => {
      setLocation('/');
    }, 300);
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
          <h1 className="text-xl font-bold text-foreground">Novo Hábito</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-8">
        <div className="max-w-2xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>Crie um novo hábito</CardTitle>
              <p className="text-sm text-muted-foreground mt-2">
                Seja específico sobre o que você quer acompanhar e por quê.
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div className="space-y-2">
                  <Label htmlFor="name">Nome do Hábito</Label>
                  <Input
                    id="name"
                    placeholder="Ex: Meditação, Exercício, Leitura"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    disabled={isSubmitting}
                    autoFocus
                  />
                </div>

                {/* Purpose */}
                <div className="space-y-2">
                  <Label htmlFor="purpose">Por que você quer esse hábito?</Label>
                  <Textarea
                    id="purpose"
                    placeholder="Ex: Reduzir ansiedade, melhorar saúde, desenvolver criatividade"
                    value={purpose}
                    onChange={(e) => setPurpose(e.target.value)}
                    disabled={isSubmitting}
                    rows={3}
                  />
                  <p className="text-xs text-muted-foreground">
                    O propósito ajuda você a entender se o hábito está realmente servindo.
                  </p>
                </div>

                {/* Frequency */}
                <div className="space-y-2">
                  <Label htmlFor="frequency">Quantas vezes por semana?</Label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5, 6, 7].map((freq) => (
                      <button
                        key={freq}
                        type="button"
                        onClick={() => setFrequency(freq.toString())}
                        disabled={isSubmitting}
                        className={`flex-1 py-2 px-3 rounded-lg border-2 transition-all ${
                          frequency === freq.toString()
                            ? 'border-primary bg-primary text-primary-foreground'
                            : 'border-border bg-background text-foreground hover:border-primary/50'
                        }`}
                      >
                        {freq}x
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Comece com uma frequência realista para você.
                  </p>
                </div>

                {/* Submit */}
                <div className="flex gap-3 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setLocation('/')}
                    disabled={isSubmitting}
                  >
                    Cancelar
                  </Button>
                  <Button
                    type="submit"
                    disabled={!name.trim() || !purpose.trim() || isSubmitting}
                    className="flex-1"
                  >
                    {isSubmitting ? 'Criando...' : 'Criar Hábito'}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
