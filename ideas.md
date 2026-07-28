# HabitAdapt - Ideias de Design

## Três Abordagens Estilísticas

### 1. Minimalismo Funcional
**Tema:** Simplicidade radical com foco absoluto na clareza
**Descrição:** Design extremamente limpo, espaço em branco generoso, tipografia hierárquica clara. Sem distrações visuais.
**Probabilidade:** 0.08

### 2. Wellness Orgânico
**Tema:** Natureza, crescimento, respiração
**Descrição:** Formas arredondadas, paleta de tons terrosos e verdes suaves, animações fluidas que sugerem crescimento natural. Sensação de calma e progressão.
**Probabilidade:** 0.06

### 3. Geométrico Moderno
**Tema:** Precisão, estrutura, movimento controlado
**Descrição:** Linhas limpas, grid-based, paleta neutra com um acento vibrante. Animações que reforçam precisão e feedback imediato.
**Probabilidade:** 0.07

---

## Abordagem Escolhida: **Wellness Orgânico**

### Design Movement
Inspirado em **Biophilic Design** e **Slow Tech** — a ideia de que interfaces podem respirar, crescer e se adaptar como organismos vivos. Rejeita a urgência e a punição, abraçando a paciência e a observação.

### Core Principles
1. **Respiração:** Espaço generoso entre elementos, permitindo que o olho descanse
2. **Crescimento Gradual:** Progressão visual que sugere evolução, não conquista
3. **Humanidade:** Formas suaves, sem ângulos agressivos; linguagem compassiva
4. **Adaptabilidade:** O sistema se molda ao usuário, não o contrário

### Color Philosophy
- **Primária:** Verde sálvia (`#5a8a6f`) — calma, renovação, esperança sem urgência
- **Secundária:** Bege quente (`#f5f1e8`) — acolhimento, neutralidade
- **Acento:** Coral suave (`#d97a6d`) — gentileza, não alarme
- **Fundo:** Branco com toque de bege (`#faf8f5`) — respiração visual
- **Texto:** Cinza profundo (`#2a2a2a`) — legibilidade sem rigidez

**Intenção Emocional:** A paleta evita preto/branco puro (muito clínico) e preto/branco alto contraste (muito urgente). Verde + bege + coral criam um espaço que diz "você está seguro, pode respirar, vamos observar juntos".

### Layout Paradigm
- **Mobile-first:** Coluna única, fluida, sem grade rígida
- **Seções com respiração:** Padding vertical generoso (3-4rem entre seções)
- **Cards com sombra suave:** Profundidade sem dramaticidade
- **Tipografia escalonada:** Títulos grandes e respiros, corpo legível

### Signature Elements
1. **Onda suave:** Dividers ondulados entre seções (não retos, sugerem fluxo)
2. **Ícones arredondados:** Lucide-react com stroke suave, não preenchimento duro
3. **Animações de respiração:** Elementos que crescem/encolhem levemente, sugerindo vida

### Interaction Philosophy
- **Sem punição:** Nenhum erro em vermelho vibrante; feedback é sempre orientador
- **Feedback gentil:** Toasts em tom suave, não alarmante
- **Transições fluidas:** Tudo se move com ease-out suave, nunca abrupto
- **Cliques satisfatórios:** Botões escalam levemente ao pressionar, confirmando que foram ouvidos

### Animation
- **Entrada de elementos:** Fade + scale(0.95) com 300ms ease-out
- **Hover em cards:** Elevação suave (sombra aumenta), sem mudança de cor agressiva
- **Transições de página:** Fade suave, 200ms
- **Respiração de elementos:** Pulse suave em elementos de status (não piscante)
- **Respeitar prefers-reduced-motion:** Desabilitar animações para usuários que solicitam

### Typography System
- **Display:** Geist Sans (bold, 2.5rem+) — títulos principais, marca
- **Heading:** Geist Sans (semibold, 1.5-2rem) — seções
- **Body:** Inter (regular, 1rem) — conteúdo legível
- **Small:** Inter (regular, 0.875rem) — labels, hints
- **Hierarquia:** Peso e tamanho criam estrutura, não cor

### Brand Essence
**Posicionamento:** Um sistema de hábitos que respeita o seu ritmo, observa o que funciona e te orienta a adaptar — não te julga, não te cobra, apenas te acompanha.

**Personalidade:** Compassivo, observador, paciente, orientador.

### Brand Voice
- **Headlines:** Conversacional, sem urgência. Exemplo: "O que você quer acompanhar?" (não "Comece Agora!")
- **CTAs:** Sugestivos, não imperativos. Exemplo: "Vamos começar" (não "Cadastre-se Agora!")
- **Microcopy:** Orientador, nunca punitivo. Exemplo: "Que tal ajustar a frequência?" (não "Você falhou")

### Wordmark & Logo
**Conceito:** Um símbolo de crescimento — uma folha ou broto estilizado, com linhas suaves e arredondadas. Cor: verde sálvia. Sem texto no ícone, apenas o símbolo.

### Signature Brand Color
**Verde Sálvia (#5a8a6f):** Cor que encapsula o sistema — crescimento, renovação, calma. Usada em botões primários, ícones, acentos.

---

## Estrutura do App

### Páginas Principais
1. **Home/Dashboard:** Visão geral dos hábitos, status atual
2. **Adicionar Hábito:** Formulário simples para criar novo hábito
3. **Detalhe do Hábito:** Histórico, análise, sugestões de adaptação
4. **Configurações:** Ajustes de preferências

### Fluxo de Dados (localStorage)
- Hábitos: `{ id, nome, propósito, frequência, dataCriação, registros: [] }`
- Registros: `{ data, completado, nota }`

### Lógica de Adaptação
- **Análise de 7 dias:** Se menos de 50% de conclusão, sugerir reduzir frequência
- **Análise de 30 dias:** Se mais de 80%, sugerir aumentar frequência
- **Feedback orientador:** "Você completou 3 de 7 dias. Que tal tentar 3x por semana?" (não "Falhou")
