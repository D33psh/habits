import { useEffect } from 'react';

export function TestDataLoader() {
  useEffect(() => {
    // Verificar se já tem dados
    const existing = localStorage.getItem('habitadapt_habits');
    if (existing) return;

    // Gerar dados de teste
    const today = new Date();
    const testHabits = [
      {
        id: '1',
        name: 'Meditação',
        purpose: 'Reduzir ansiedade e melhorar foco',
        frequency: 5,
        createdAt: new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString(),
        records: generateRecords(25, 30, today),
      },
      {
        id: '2',
        name: 'Exercício',
        purpose: 'Melhorar saúde cardiovascular',
        frequency: 3,
        createdAt: new Date(today.getTime() - 20 * 24 * 60 * 60 * 1000).toISOString(),
        records: generateRecords(12, 20, today),
      },
    ];

    localStorage.setItem('habitadapt_habits', JSON.stringify(testHabits));
  }, []);

  return null;
}

function generateRecords(
  targetCompleted: number,
  totalDays: number,
  baseDate: Date
) {
  const records = [];
  const ratio = targetCompleted / totalDays;

  for (let i = 0; i < totalDays; i++) {
    const date = new Date(baseDate);
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];

    if (Math.random() < ratio) {
      records.push({
        date: dateStr,
        completed: true,
      });
    }
  }

  return records;
}
