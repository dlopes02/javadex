# JavaDex — Plataforma Interativa de Estudo de Java, Python e C

O **JavaDex** é uma plataforma web estática interativa desenhada para aprendizagem estruturada e preparação de exames universitários de **Java**, **Python** e **C**. Foi construída em **100% Vanilla HTML5, CSS3 e JavaScript (ES6+)** — sem frameworks, sem ferramentas de build e sem dependências externas de runtime — com persistência local, modo escuro/claro e identidade visual própria para cada linguagem.

---

## Visão Geral do Conteúdo

| Linguagem | Lições (Tempo est.) | Módulos | Exercícios c/ Solução | Quizzes | Banco de Exame | Flashcards | Checklist | Traços em Memória | Erros Comuns |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Java** | 15 (~8h 11m) | 8 | 15 | 15 | 18 | 15 | 12 | 3 | 8 |
| **Python** | 13 (~6h 14m) | 8 | 13 | 13 | 18 | 15 | 12 | 3 | 8 |
| **C** | 13 (~6h 47m) | 8 | 13 | 13 | 18 | 15 | 12 | 3 | 8 |
| **Total** | **41 (~21h 12m)** | **24** | **41** | **41** | **54** | **45** | **36** | **9** | **24** |

> Além dos percursos individuais, o **Comparador 3-em-1** cobre **9 tópicos essenciais** lado a lado em Java, Python e C, filtráveis por **6 categorias**.

---

## Funcionalidades Principais

### 1. Três Percursos Completos com Identidade Visual Própria
- **Java (15 lições)** — Palete *Roxo Neon + Ciano* (predefinida). Abrange sintaxe, controlo de fluxo, métodos, *Input com `Scanner` e leitura segura*, arrays e `String`, *Matrizes 2D e Recursividade*, POO, herança/polimorfismo/interfaces, *`equals`, `hashCode`, `Comparable` e `Comparator`*, exceções e ficheiros, Collections/Generics, Lambdas/Streams/`Optional`, debug/testes e treino de exame.
- **Python (13 lições)** — Palete *Verde Esmeralda Neon + Lima-Dourado*. Abrange sintaxe e tipos, condições e ciclos, funções, listas/tuplos/slicing, dicionários/conjuntos/strings, *Matrizes (Listas 2D) e Recursividade*, exceções e ficheiros, POO, comprehensions/lambdas, *Módulos, CSV/JSON e Projetos*, *Debug, Erros Comuns e Boas Práticas* e treino de exame.
- **C (13 lições)** — Palete *Vermelho Carmesim Neon + Âmbar Neon*. Abrange compilação com `gcc`, tipos/`printf`/`scanf`, controlo de fluxo, funções e protótipos, arrays e strings (`'\0'`), *Matrizes 2D, Recursividade e Aritmética de Ponteiros*, ponteiros e endereços, memória dinâmica (`malloc`/`free`), `struct`/`typedef`/`->`, *Listas Ligadas Dinâmicas*, ficheiros e leitura segura, *Ficheiros `.h`/`.c`, Include Guards e Debug* e treino de exame.
- **Modo Escuro e Modo Claro** harmonizados nas 3 linguagens (6 combinações de tema), restaurados no `<head>` antes da renderização para evitar flashes ao recarregar.

### 2. Dashboard Dinâmico e Navegação
- **Visão Geral (Dashboard):** acessível a qualquer momento clicando no logótipo **JavaDex** ou em *Visão geral* na barra lateral. Apresenta:
  - Resumo de métricas da linguagem ativa (lições concluídas, tempo restante estimado, quizzes acertados, flashcards dominados e melhor nota de simulado);
  - Cartão dinâmico de **"Próximo passo recomendado"** adaptado ao progresso atual;
  - Plano de estudo em **4 fases** e roteiro clicável por módulos com barras de progresso.
- **Barra Lateral Filtrável:** filtros rápidos (**Todas**, **Só exame**, **Por fazer**), percentagem de conclusão por módulo, indicadores de lição concluída (`✓`) e quiz acertado (`Q✓`), e drawer responsivo em ecrãs móveis.

### 3. Pesquisa Global Inteligente
- Atalho `/` ou escrita direta na caixa de pesquisa abre um **dropdown flutuante** (`combobox`/`listbox` acessível) que pesquisa em simultâneo em:
  1. **Lições** da linguagem ativa (título, módulo, resumo e corpo),
  2. **Dicionário de Erros Comuns** da linguagem ativa,
  3. **Comparador Java vs Python vs C**.
- Suporta navegação completa por teclado (`ArrowDown`, `ArrowUp`, `Enter`, `Escape`), fecho ao clicar fora e deslocação automática com destaque para o item selecionado.

### 4. Traço Passo-a-Passo em Memória
- Visualizador de execução com **9 cenários didáticos (3 por linguagem)**:
  - **Java:** ciclo `for` e acumulador de pares (12 passos); array por referência vs `int` por valor (6 passos); objeto `Aluno` e chamada polimórfica (6 passos).
  - **Python:** `range()` e referência partilhada `b = a` (8 passos); frequências com `dict.get()` (9 passos); pilha recursiva de `fatorial(3)` (7 passos).
  - **C:** ponteiros, endereços `&` e desreferência `*` (4 passos); função `trocar(&a, &b)` (6 passos); percurso de string até `'\0'` (8 passos).
- Destaque visual da linha ativa (`▶`), tabela de memória/variáveis/endereços com realce a verde nos valores alterados, consola de output acumulado, explicação passo a passo, controlos **Anterior / Seguinte / Reproduzir-Pausar / Reiniciar** e ligação direta à lição relacionada.

### 5. Dicionário de Erros Comuns & Debug
- **24 erros clássicos (8 por linguagem)** com filtro instantâneo por sintoma ou mensagem de erro, causa explicada em português simples, comparação lado a lado **Código errado vs Código corrigido** com syntax highlighting e botão **"Abrir lição"** para revisão direta.

### 6. Simulado de Exame (0 a 20 valores)
- Combina as **18 questões dedicadas do banco de exame** com os **quizzes das lições** de cada linguagem (33 questões em Java, 31 em Python e 31 em C), com opções baralhadas a cada tentativa.
- Dois modos:
  - **Treino rápido:** 10 perguntas aleatórias sem limite de tempo.
  - **Exame cronometrado:** 15 perguntas com relógio de **15:00**, aviso visual nos últimos 2 minutos e entrega automática ao chegar a `00:00`.
- **Relatório final completo:** classificação na escala 0–20, registo da melhor nota por linguagem, **Diagnóstico por Módulo** destacando pontos fracos (< 70%) no topo com botão **"Rever módulo"**, e revisão detalhada de todas as respostas erradas com ligação à lição respetiva.

### 7. Comparador Java vs Python vs C
- Cheat sheet lado a lado com **9 tópicos essenciais** (*Hello World e compilação*, *Variáveis e divisão*, *Input/Output*, *Condições e ciclos*, *Funções/Métodos*, *Arrays e Listas*, *Strings*, *Estruturas de dados/Objetos*, *Erros, ficheiros e memória*).
- Filtro por categoria (*Todos*, *Base & I/O*, *Fluxo & Funções*, *Arrays & Strings*, *POO & Structs*, *Erros & Memória*), botão de cópia em cada bloco de código e destaque de **diferença-chave** em cada tópico.

### 8. Exercícios Práticos, Quizzes e Coluna de Estudo
- **Editor de Exercícios no Browser:** validação instantânea por regras com **checklist visual de requisitos (`✓` / `✕`)** (ignorando comentários automaticamente), dicas, solução comentada expansível, auto-save de rascunhos por exercício, `Tab` (+4 espaços, incluindo seleção multi-linha), `Shift+Tab` (-4 espaços) e `Enter` com auto-indentação sensível à linguagem (`:` em Python; `{` em Java e C).
- **Checklist de Exame:** 12 pontos essenciais por linguagem com contador de progresso.
- **Flashcards Rápidos:** 15 cartões por linguagem com revelação por clique ou teclado (`Enter`/`Space`), marcação **"Já sei"**, filtro **"Só por rever"** e botão **"Baralhar"**.
- **Bloco de Notas:** notas independentes por linguagem com auto-save e exportação direta para Markdown (**`Exportar .md`**).
- **Timer Pomodoro:** secção colapsável (`<details>`) com modos **Foco 25m** e **Pausa 5m** e aviso sonoro suave gerado via **Web Audio API**.

### 9. Persistência Local e Portabilidade (Backup JSON)
- Todo o progresso, rascunhos de exercícios, quizzes acertados, checklists, flashcards dominados, melhor nota de simulado, notas, tema e linguagem ativa ficam guardados em `localStorage` por linguagem.
- **Exportar / Importar Backup (`.json`):** guarda e restaura integralmente os dados das 3 linguagens num único ficheiro portátil (`javadex-backup-AAAA-MM-DD.json`), além da opção para limpar o progresso da linguagem ativa.

---

## Estrutura do Projeto

```text
javadex/
├── assets/
│   └── favicon.svg          # Ícone vetorial SVG da aplicação
├── css/
│   └── styles.css           # Sistema de design, 6 paletes (3 linguagens × dark/light) e layout responsivo
├── js/
│   ├── data/
│   │   ├── java.js          # 15 lições, exercícios/soluções, checklist (12), flashcards (15) e examBank (18)
│   │   ├── python.js        # 13 lições, exercícios/soluções, checklist (12), flashcards (15) e examBank (18)
│   │   ├── c.js             # 13 lições, exercícios/soluções, checklist (12), flashcards (15) e examBank (18)
│   │   ├── languages.js     # Configuração unificada, metadados e chaves de armazenamento das 3 linguagens
│   │   ├── compare.js       # 6 categorias e 9 tópicos do comparador Java vs Python vs C
│   │   ├── traces.js        # 9 cenários de execução passo-a-passo em memória (3 por linguagem)
│   │   └── errors.js        # 24 erros comuns com causa e código errado vs corrigido (8 por linguagem)
│   ├── highlighter.js       # Syntax highlighter Vanilla JS (Java, Python, C) com numeração e linha ativa
│   └── app.js               # Controlador da SPA: vistas, pesquisa global, editor, simulado, backup e Pomodoro
├── index.html               # Estrutura HTML5 semântica, emblema SVG inline e carga dos módulos
├── server.js                # Servidor HTTP estático local em Node.js (opcional, zero dependências)
└── README.md
```

---

## Como Abrir e Executar

### Opção 1 — Diretamente no Browser
Abre o ficheiro `index.html` diretamente em qualquer navegador moderno (não requer build nem servidor).

### Opção 2 — Servidor Local com Node.js
Executa o servidor estático incluído na raiz do projeto:

```bash
node server.js
```

Por omissão, a aplicação fica disponível em:

```text
http://localhost:3000/
```

Podes definir outra porta através da variável de ambiente `PORT`:

```powershell
$env:PORT=8080; node server.js
```

---

## Atalhos de Teclado

| Contexto | Atalho | Ação |
| :--- | :--- | :--- |
| Global | `/` | Focar a caixa de pesquisa global |
| Global / Pesquisa | `Escape` | Fechar dropdown de pesquisa ou menu lateral mobile |
| Dropdown de Pesquisa | `ArrowDown` / `ArrowUp` / `Enter` | Navegar e abrir o resultado selecionado |
| Editor de Exercícios | `Tab` / `Shift+Tab` | Indentar (+4 espaços) / recuar (-4 espaços), incluindo blocos multi-linha |
| Editor de Exercícios | `Enter` | Nova linha com auto-indentação (`:` em Python; `{` em Java e C) |
| Flashcard | `Enter` / `Space` | Revelar resposta do cartão focado |

---

## Tecnologias

- **HTML5** semântico e acessível (atributos ARIA `combobox`/`listbox`, `<details>` nativo, SVG inline reutilizável)
- **CSS3** com custom properties por linguagem e tema (`data-lang` + `data-theme`), Grid/Flexbox responsivo (desktop, tablet e mobile até `420px`) e suporte a `prefers-reduced-motion`
- **JavaScript (ES6+)** puro com persistência em `localStorage`, **Web Audio API** (alerta do Pomodoro), **Clipboard API** (com fallback) e **FileReader / Blob API** (exportação `.md` e backup `.json`)
- **Node.js** (módulos nativos `http`, `fs`, `path`) apenas para o servidor estático local opcional (`server.js`)

---

Feito por David Lopes
