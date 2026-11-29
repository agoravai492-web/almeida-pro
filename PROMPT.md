# Almeida Pro — prompt do app

PWA mobile-first de treinos e consultoria fitness, com área de membros estilo Netflix, gestão de treinos e acompanhamento de progresso. Este arquivo guarda o prompt completo para recriar ou evoluir o app com uma IA.

**Como usar:** copie tudo o que está na seção "Prompt" e cole na IA. Coloque a imagem do logotipo em `assets/logo.jpg` (a IA deve referenciá-la; ela não vem no prompt).

---

## Prompt

Crie uma aplicação web responsiva (mobile-first, PWA) chamada **"Almeida Pro"**: uma plataforma de treinos e consultoria fitness que combina uma área de membros estilo Netflix com gestão de treinos e acompanhamento de progresso. O idioma é português do Brasil.

### Identidade e design
- Tema escuro: fundo `#0F172A`, cartões `#1E293B`, destaques em verde-neon `#10B981` e laranja `#F97316` nos botões de ação.
- Tipografia: Barlow Condensed (títulos) e Barlow (texto), com fallback para fontes do sistema.
- Use o logotipo enviado (`assets/logo.jpg`) no cabeçalho e na tela de login. Fundo do cabeçalho e do login combinando com o logo (`#121E2E`).
- Cantos arredondados, sombras suaves, feedback ao toque nos botões, respeito a `prefers-reduced-motion` e às áreas seguras do celular (`safe-area-inset`).
- Navegação por barra inferior. Botão de alternância **Aluno | Treinador** fixo no cabeçalho, para testes.

### Tela de login
- **Contas:** aluno e treinador criam usuário e senha na interface (nome, usuário, senha e confirmação). Senha com hash PBKDF2 via WebCrypto; bloqueio de 30 s após 5 tentativas erradas. Conta de treinador exige um código de treinador (o primeiro treinador define o código). Sessão lembrada; botão "Sair". Dados do app separados por usuário. Botão "Ver demonstração (sem conta)".
- Logo, frase de apresentação e botões "Entrar como aluno" e "Entrar como treinador".
- Card **"Teste 7 dias grátis"**: mostra "Faltam N dias grátis" com contagem real. No dia 8, abre uma tela de assinatura por **R$ 29,90/mês**. Inclua o botão "Simular dia 8 (demonstração)".

### Visão do aluno (abas: Início, Progresso, Nutrição, Montar, Comunidade, Perfil)
1. **Início**
   - Saudação e três indicadores (streak, XP, dia do desafio).
   - Botão grande **"MONTAR MEU TREINO"**.
   - Botão grande **"TREINEI HOJE"**: dá +10 XP, aumenta o streak ("🔥 12 dias seguidos") e atualiza o ranking. Se clicar de novo no mesmo dia, avisa que já treinou.
   - **Desafio 21 Dias**: barra "Dia 12 de 21" e grade de 21 dias (concluídos, hoje destravado, próximos com cadeado). Ao concluir o treino do desafio, o próximo dia destrava.
   - Botão verde **"Falar com o Denis"** (link `wa.me` com mensagem pronta).
   - Banner do "Treino do Dia" e carrosséis horizontais de capas verticais: "Meus Treinos Personalizados", "Programas em Casa (Sem Equipamento)", "Foco em Hipertrofia" e "Treinos Rápidos 15 min".
2. **Tela de treino**
   - Cabeçalho com barra de progresso e cronômetro ("3 de 12 séries · 08:45").
   - Cada exercício expande um painel de demonstração: ilustração animada com botão Pausar, 3 dicas de execução e botão "Ver vídeo de execução" (abre a busca do YouTube).
   - Séries com campos de carga (kg) e repetições, botão de concluir e **cronômetro de descanso** que dispara automaticamente (com ajuste ±15 s e pular).
   - Botões "Falar com o Denis" e "Salvar para offline" (marca "Disponível offline").
   - Ao finalizar: resumo com séries, volume de carga (kg × repetições), minutos e XP.
3. **Progresso e gamificação**
   - Gráfico de carga total (volume load) por semana, calendário de frequência do mês, histórico de avaliações (peso e % de gordura) e ranking por pontos.
   - **Antes e Depois**: três espaços (Dia 1, Dia 30, Dia 90) com upload de foto e peso, lado a lado, mostrando a variação em kg.
   - **Avaliação por foto + IA (simulada)**: 2 fotos + peso, botão "Analisar com IA" sugere o foco do mês e o programa; o aluno ou treinador só aprova.
4. **Nutrição**
   - Plano alimentar do dia com 5 refeições, calorias totais e macros (proteínas, carboidratos, gorduras) com barras de meta.
   - **15 receitas de 5 minutos** com filtro Todas / Café / Jantar, tempo, calorias e ingredientes que abrem ao tocar.
5. **Montar** (título "Montar Meu Treino")
   - Passo a passo: **objetivo** (Emagrecer, Ganhar massa, Definir, Disposição, Sem dor), **local** (em casa sem equipamento, com cadeira e garrafa, academia, parque) e **tempo** (10, 15, 20, 30 min).
   - O treino gerado sempre tem **5 exercícios**; o tempo escolhido ajusta séries e descanso. "Sem dor" usa só exercícios iniciantes e de baixo impacto.
   - Resultado com resumo (≈ kcal), cartão por exercício (séries × repetições, descanso, equipamento, nível), botão 🔄 para trocar um exercício, "Gerar outro treino" e "Começar treino". O treino entra em "Meus Treinos Personalizados".
   - **Biblioteca de 107 exercícios** em 12 categorias (Peito 9, Costas 9, Pernas 10, Bíceps 8, Tríceps 8, Glúteos 9, Braços 6, Ombros 9, Abdômen 10, Cardio 10, Alongamento / Mobilidade 10, Corpo Todo 9). Busca por nome, filtros por categoria, equipamento (Sem equipamento, Cadeira, Garrafa, Elástico, Academia) e nível (Iniciante, Intermediário, Avançado). Cada card mostra ilustração, músculo, nível, equipamento e calorias estimadas; ao tocar, abre o painel de demonstração.
6. **Comunidade**: mural com publicações ("Maria completou Dia 12!"), curtir, comentar e postar a própria vitória. Concluir um dia do desafio publica automaticamente.
7. **Perfil**: plano atual, botão "Falar com o Denis" e **lembretes inteligentes** às 6h e às 18h (liga/desliga) com botão "Testar lembrete" (notificação do navegador, com aviso dentro do app como alternativa).

### Visão do treinador / admin (abas: Painel, Treino IA, Conteúdo, Alunos)
1. **Painel**: alunos ativos, treinos concluídos na semana, receita mensal simulada e inadimplentes; gráfico de receita dos últimos 8 meses; lista "Precisam de atenção" (inadimplentes com botão "Cobrar" e alunos 4+ dias sem treinar com botão "Chamar", ambos via WhatsApp); ranking dos mais engajados.
2. **Treino IA (simulado)**: escolher aluno ou programa coletivo, descrever o treino (ex.: "Treino ABC foco em glúteos e pernas"), atalhos de pedidos prontos, nível e local. A IA monta treinos de 5 exercícios da biblioteca (A, B e C quando pedido ABC), com séries e repetições editáveis, remover exercício, "Gerar outro" e "Salvar e enviar ao aluno" (aparece na home do aluno).
3. **Conteúdo**: formulário para cadastrar programa estilo Netflix (título, categoria, capa vertical com upload, link do vídeo); biblioteca agrupada por categoria, com opção de excluir os programas criados.
4. **Alunos**: busca, filtro Todos / Ativo / Inadimplente, detalhes por aluno (frequência, dias sem treinar, peso, % de gordura, WhatsApp, marcar inadimplente/ativo), formulário de novo aluno, **avaliação física** (sexo, idade, peso, altura, 3 dobras; IMC com classificação e % de gordura por Jackson-Pollock calculados automaticamente) com **histórico por aluno** (evolução de peso e gordura, gráficos, massa magra e massa gorda, enviar resultado por WhatsApp) e **gerador de link de checkout/assinatura** por plano (Mensal R$ 149, Trimestral R$ 129, Consultoria VIP R$ 299).
   - Também inclui o card de avaliação por foto + IA.

### Dados fictícios
Preencha tudo com dados realistas: 8 alunos (nomes, planos, status, frequência, peso e % de gordura), 12 programas com capas coloridas, 107 exercícios, receitas, plano alimentar, posts da comunidade e gráficos já preenchidos, para o app abrir funcional e navegável.

### Requisitos técnicos
- HTML, CSS e JavaScript puros em um único `index.html` (sem framework e sem dependências externas além das fontes do Google Fonts).
- PWA de verdade: `manifest.webmanifest` (nome "Almeida Pro", `display: standalone`, tema `#0F172A`, ícones 192 e 512 px gerados a partir do logo) e `sw.js` com cache offline do app e dos treinos salvos.
- Estado salvo em `localStorage` (XP, streak, desafio, teste grátis, posts, treinos offline, avaliações). Envolva toda leitura e escrita em `try/catch`.
- Acessibilidade: `aria-label` em botões só com ícone, foco visível, contraste suficiente.
- Escape de HTML em tudo que o usuário digita (posts, comentários, nomes).

### Limitações conhecidas (a evoluir depois)
- Análise por IA e treinos gerados são simulados (regras locais, sem modelo real).
- Comunidade e dados de alunos são locais ao aparelho; para compartilhar entre usuários é preciso um backend.
- Pagamento é simulado; integrar com um checkout real (Hotmart, Stripe, Mercado Pago etc.).
- Exercícios usam ilustração animada; trocar por vídeos reais próprios.

---

## Estrutura sugerida do repositório

```
almeida-pro/
├─ index.html
├─ manifest.webmanifest
├─ sw.js
├─ assets/
│  ├─ logo.jpg
│  ├─ icon-192.png
│  └─ icon-512.png
├─ PROMPT.md
└─ README.md
```

## Publicar no GitHub Pages

1. Crie um repositório público e envie os arquivos.
2. Em **Settings → Pages**, escolha a branch `main` e a pasta `/ (root)`.
3. Abra o endereço gerado (`https://SEU-USUARIO.github.io/almeida-pro/`) no celular e use "Adicionar à tela inicial".
