// Script para popular dados de teste
const testHabits = [
  {
    id: '1',
    name: 'Meditação',
    purpose: 'Reduzir ansiedade e melhorar foco',
    frequency: 5,
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    records: generateRecords(25, 30),
    color: '#5a8a6f',
  },
  {
    id: '2',
    name: 'Exercício',
    purpose: 'Melhorar saúde cardiovascular',
    frequency: 3,
    createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
    records: generateRecords(12, 20),
    color: '#5a8a6f',
  },
];

function generateRecords(completed, totalDays) {
  const records = [];
  const today = new Date();
  
  for (let i = 0; i < totalDays; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];
    
    if (Math.random() < completed / totalDays) {
      records.push({
        date: dateStr,
        completed: true,
      });
    }
  }
  
  return records;
}

// Salvar no localStorage
localStorage.setItem('habitadapt_habits', JSON.stringify(testHabits));
console.log('Dados de teste carregados!');
