<div align="center">

<img src="logo.jpg" alt="Almeida Pro" width="220">

# Almeida Pro

**Treinos, progresso e consultoria fitness em um só app.**
Área de membros estilo Netflix, treino guiado e painel de gestão para o personal trainer.

[Abrir o app](https://agoravai492-web.github.io/almeida-pro/) · [Prompt do projeto](PROMPT.md)

</div>

---

## Sobre

O **Almeida Pro** é um PWA (aplicativo web instalável) mobile-first para personal trainers e alunos. O aluno treina com um app que lembra um serviço de streaming. O treinador gerencia alunos, treinos, avaliações e cobranças no mesmo lugar.

O app tem dois perfis, **Aluno** e **Treinador**, escolhidos na tela inicial.

## Funcionalidades

### Contas e acesso
- Cada aluno e cada treinador cria o próprio **usuário e senha** dentro do app. A senha é guardada com hash (PBKDF2), nunca em texto puro.
- Para criar uma conta de treinador é preciso um **código de treinador**: o primeiro treinador define o código, e os próximos precisam dele.
- A tela inicial mostra apenas **Aluno** e **Treinador**. Cada um cria a conta ou entra com usuário e senha. O teste grátis de 7 dias começa quando o aluno cria a conta.
- O app abre **zerado**: sem alunos, treinos, posts ou avaliações de exemplo.

### Para o aluno
- **Home estilo Netflix:** banner do treino do dia e carrosséis de programas (personalizados, em casa, hipertrofia e treinos rápidos de 15 min).
- **Desafio 21 Dias:** barra de progresso e grade de dias, com o próximo dia destravando ao concluir o treino.
- **Treinei hoje:** check-in diário com XP, streak e ranking.
- **Montar Meu Treino:** o aluno escolhe objetivo, local e tempo, e o app gera um treino de 5 exercícios, com opção de trocar exercícios.
- **Biblioteca com 107 exercícios:** 12 categorias, busca e filtros por equipamento e nível.
- **Treino guiado:** demonstração de cada exercício, registro de carga e repetições, cronômetro de descanso e resumo ao finalizar.
- **Progresso:** volume de carga, frequência em calendário, avaliações físicas, antes e depois com fotos e ranking.
- **Nutrição:** plano alimentar do dia com calorias e macros, mais 15 receitas de 5 minutos.
- **Comunidade:** mural para postar vitórias, curtir e comentar.
- **Lembretes** às 6h e às 18h e **modo offline** para treinos salvos.
- **Teste de 7 dias grátis** com tela de assinatura no dia 8.

### Para o treinador
- **Painel:** alunos ativos, treinos da semana, receita mensal, alertas de inadimplência e de alunos sem treinar.
- **Treino com IA (simulado):** descreva o treino e receba uma sugestão editável, que pode ser enviada ao aluno.
- **Conteúdo:** cadastro de novos programas com capa e link de vídeo.
- **Alunos:** busca, status, avaliação física (IMC e % de gordura calculados) com histórico, link de checkout e contato por WhatsApp.
- **Avaliação por foto com IA (simulada)** para sugerir o foco do mês.

## Tecnologias

- HTML, CSS e JavaScript puros, sem framework
- PWA: `manifest.json` e service worker
- Dados salvos no `localStorage` do aparelho
- Fontes: Barlow e Barlow Condensed (Google Fonts)

## Como usar

### Online
Abra o endereço do app no celular e use **Adicionar à tela inicial** para instalar.

### No computador
```bash
git clone https://github.com/agoravai492-web/almeida-pro.git
cd almeida-pro
# abra o index.html no navegador, ou sirva a pasta localmente:
npx serve .
```

### Publicar no GitHub Pages
1. Envie os arquivos para um repositório público.
2. Em **Settings → Pages**, escolha a branch `main` e a pasta `/ (root)`.
3. Acesse `https://agoravai492-web.github.io/almeida-pro/`.

## Estrutura

```
almeida-pro/
├─ index.html
├─ manifest.json
├─ sw.js
├─ icon-192.png
├─ icon-512.png
├─ icon-maskable-512.png
├─ logo.jpg
├─ PROMPT.md
└─ README.md
```

## Limitações atuais

- As contas ficam **no aparelho** (`localStorage`): não há recuperação de senha e quem cria a conta em um celular não entra em outro. Para contas reais entre dispositivos, use um backend como Supabase ou Firebase.
- A IA de treinos e de avaliação por foto é **simulada**, com regras locais e sem modelo real.
- Comunidade, alunos e avaliações ficam **no aparelho**. Para compartilhar entre usuários é preciso um backend.
- O pagamento é **simulado**. Integre com um checkout real (Hotmart, Stripe, Mercado Pago etc.).
- Os exercícios usam ilustração animada. Para vídeos reais, adicione os seus.

## Roadmap

- [ ] Backend e login real
- [ ] Pagamento e assinatura recorrente
- [ ] Vídeos próprios dos exercícios
- [ ] Notificações push
- [ ] IA real para treinos e avaliação por foto

## Recriar ou evoluir com IA

O arquivo [`PROMPT.md`](PROMPT.md) tem o prompt completo do app, pronto para colar em uma IA.

## Contato

**Almeida Pro** · [seu contato aqui]

## Licença

Defina a licença do projeto (por exemplo, MIT) ou mantenha todos os direitos reservados.
